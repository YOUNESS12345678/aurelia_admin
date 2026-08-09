"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { messageSchema } from "@/lib/validation/schemas";

export interface MessageActionResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function parseForm(formData: FormData) {
  return messageSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    subject: formData.get("subject") || "",
    body: formData.get("body"),
  });
}

export async function createMessageAction(
  formData: FormData
): Promise<MessageActionResult> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("messages").insert({
    ...parsed.data,
    is_read: true,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function updateMessageAction(
  id: string,
  formData: FormData
): Promise<MessageActionResult> {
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
    .from("messages")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/messages");
  return { success: true };
}

export async function toggleMessageReadAction(
  id: string,
  isRead: boolean
): Promise<MessageActionResult> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function deleteMessageAction(id: string): Promise<MessageActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("messages").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin/dashboard");
  return { success: true };
}
