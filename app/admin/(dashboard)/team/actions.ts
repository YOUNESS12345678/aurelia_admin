"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { teamMemberSchema } from "@/lib/validation/schemas";

export interface TeamActionResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function parseForm(formData: FormData) {
  return teamMemberSchema.safeParse({
    name: formData.get("name"),
    role: formData.get("role"),
    bio: formData.get("bio") || "",
    credentials: formData.get("credentials") || "",
    photo_url: formData.get("photo_url") || "",
    sort_order: Number(formData.get("sort_order") || 0),
    is_active: formData.get("is_active") === "on",
  });
}

export async function createTeamMemberAction(
  formData: FormData
): Promise<TeamActionResult> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("team_members").insert(parsed.data);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/team");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function updateTeamMemberAction(
  id: string,
  formData: FormData
): Promise<TeamActionResult> {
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
    .from("team_members")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/team");
  return { success: true };
}

export async function deleteTeamMemberAction(id: string): Promise<TeamActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("team_members").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/team");
  revalidatePath("/admin/dashboard");
  return { success: true };
}
