"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const appointmentAdminSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(80),
  last_name: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.string().trim().min(1, "Service is required").max(160),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  preferred_date: z.string().optional().or(z.literal("")),
  preferred_time: z.string().max(40).optional().or(z.literal("")),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
});

export interface AppointmentActionResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function parseForm(formData: FormData) {
  return appointmentAdminSchema.safeParse({
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    service: formData.get("service"),
    message: formData.get("message") || "",
    preferred_date: formData.get("preferred_date") || "",
    preferred_time: formData.get("preferred_time") || "",
    status: formData.get("status"),
  });
}

export async function createAppointmentAction(
  formData: FormData
): Promise<AppointmentActionResult> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("appointments").insert({
    first_name: parsed.data.first_name,
    last_name: parsed.data.last_name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    service: parsed.data.service,
    message: parsed.data.message || null,
    preferred_date: parsed.data.preferred_date || null,
    preferred_time: parsed.data.preferred_time || null,
    status: parsed.data.status,
    source: "admin",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function updateAppointmentAction(
  id: string,
  formData: FormData
): Promise<AppointmentActionResult> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("appointments")
    .update({
      first_name: parsed.data.first_name,
      last_name: parsed.data.last_name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      service: parsed.data.service,
      message: parsed.data.message || null,
      preferred_date: parsed.data.preferred_date || null,
      preferred_time: parsed.data.preferred_time || null,
      status: parsed.data.status,
    })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function updateAppointmentStatusAction(
  id: string,
  status: "pending" | "confirmed" | "completed" | "cancelled"
): Promise<AppointmentActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function deleteAppointmentAction(
  id: string
): Promise<AppointmentActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("appointments").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");
  return { success: true };
}
