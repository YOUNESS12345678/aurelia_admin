"use server";

import { createClient } from "@/lib/supabase/server";
import { appointmentRequestSchema } from "@/lib/validation/schemas";

export interface AppointmentRequestResult {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export async function submitAppointmentRequest(
  formData: FormData
): Promise<AppointmentRequestResult> {
  const parsed = appointmentRequestSchema.safeParse({
    first_name: formData.get("first_name"),
    last_name: formData.get("last_name"),
    email: formData.get("email"),
    phone: formData.get("phone") || "",
    service: formData.get("service"),
    message: formData.get("message") || "",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[String(issue.path[0])] = issue.message;
    }
    return { fieldErrors };
  }

  // Uses the anon-key server client — RLS policy "public can insert
  // appointments" (supabase/migrations/0002_policies.sql) is what allows
  // this insert to succeed without an authenticated session.
  const supabase = await createClient();
  const { error } = await supabase.from("appointments").insert({
    first_name: parsed.data.first_name,
    last_name: parsed.data.last_name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    service: parsed.data.service,
    message: parsed.data.message ?? null,
    status: "pending",
    source: "website",
  });

  if (error) {
    return {
      error: "Something went wrong submitting your request. Please try again or call us directly.",
    };
  }

  return { success: true };
}
