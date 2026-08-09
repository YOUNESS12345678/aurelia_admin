"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/server-admin";
import { clinicSettingsSchema } from "@/lib/validation/schemas";
import { z } from "zod";

export interface SettingsActionResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export async function updateClinicSettingsAction(
  formData: FormData
): Promise<SettingsActionResult> {
  const parsed = clinicSettingsSchema.safeParse({
    clinic_name: formData.get("clinic_name"),
    phone: formData.get("phone"),
    whatsapp_link: formData.get("whatsapp_link"),
    email: formData.get("email"),
    address_line1: formData.get("address_line1"),
    address_line2: formData.get("address_line2") || "",
    hours_weekday: formData.get("hours_weekday"),
    hours_saturday: formData.get("hours_saturday"),
    hours_sunday: formData.get("hours_sunday"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }

    return { fieldErrors };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("clinic_settings")
    .update({
      ...parsed.data,
      dark_mode_default: formData.get("dark_mode_default") === "on",
    })
    .eq("id", true);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/settings");
  revalidatePath("/admin/dashboard");
  revalidatePath("/");

  return { success: true };
}

const inviteSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  full_name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(120),
});

export async function inviteAdminAction(
  formData: FormData
): Promise<SettingsActionResult> {
  const parsed = inviteSchema.safeParse({
    email: formData.get("email"),
    full_name: formData.get("full_name"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }

    return { fieldErrors };
  }

  // Create the normal Supabase server client first.
  const supabase = await createClient();

  // Get the currently logged-in user.
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "Unauthorized. Please sign in again." };
  }

  // Only an existing admin can invite another admin.
  if (user.app_metadata?.role !== "admin") {
    return { error: "Unauthorized." };
  }

  try {
    // Service-role client for admin authentication operations.
    const adminClient = createAdminClient();

    const {
      data: invited,
      error,
    } = await adminClient.auth.admin.inviteUserByEmail(
      parsed.data.email,
      {
        data: {
          full_name: parsed.data.full_name,
        },
      }
    );

    if (error || !invited.user) {
      return {
        error:
          error?.message ??
          "Failed to create the admin invitation.",
      };
    }

    // Give the invited user admin permissions.
    const { error: roleError } =
      await adminClient.auth.admin.updateUserById(
        invited.user.id,
        {
          app_metadata: {
            role: "admin",
          },
        }
      );

    if (roleError) {
      return { error: roleError.message };
    }
  } catch (err) {
    return {
      error:
        err instanceof Error
          ? err.message
          : "Failed to send invite. Check your SUPABASE_SERVICE_ROLE_KEY is set.",
    };
  }

  return { success: true };
}