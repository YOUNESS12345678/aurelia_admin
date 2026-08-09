"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { serviceSchema } from "@/lib/validation/schemas";

export interface ServiceActionResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function parseForm(formData: FormData) {
  return serviceSchema.safeParse({
    title: formData.get("title"),
    slug: formData.get("slug"),
    description: formData.get("description"),
    icon: formData.get("icon") || "Sparkles",
    price_from: formData.get("price_from")
      ? Number(formData.get("price_from"))
      : undefined,
    is_featured: formData.get("is_featured") === "on",
    sort_order: Number(formData.get("sort_order") || 0),
    is_active: formData.get("is_active") === "on",
  });
}

export async function createServiceAction(
  formData: FormData
): Promise<ServiceActionResult> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("services").insert(parsed.data);

  if (error) {
    if (error.code === "23505") {
      return { fieldErrors: { slug: "This slug is already in use." } };
    }
    return { error: error.message };
  }

  revalidatePath("/admin/services");
  revalidatePath("/admin/dashboard");
  return { success: true };
}

export async function updateServiceAction(
  id: string,
  formData: FormData
): Promise<ServiceActionResult> {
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
    .from("services")
    .update(parsed.data)
    .eq("id", id);

  if (error) {
    if (error.code === "23505") {
      return { fieldErrors: { slug: "This slug is already in use." } };
    }
    return { error: error.message };
  }

  revalidatePath("/admin/services");
  return { success: true };
}

export async function deleteServiceAction(id: string): Promise<ServiceActionResult> {
  const supabase = await createClient();
  const { error } = await supabase.from("services").delete().eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/services");
  revalidatePath("/admin/dashboard");
  return { success: true };
}
