"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { Resend } from "resend";
import { z } from "zod";

const resend = new Resend(process.env.RESEND_API_KEY);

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

  // Get appointment information before changing the status
  const { data: appointment, error: fetchError } = await supabase
    .from("appointments")
    .select(
      "id, first_name, last_name, email, service, preferred_date, preferred_time, status"
    )
    .eq("id", id)
    .single();

  if (fetchError || !appointment) {
    return {
      error: fetchError?.message || "Appointment not found",
    };
  }

  const oldStatus = appointment.status;

  // Update appointment status
  const { error: updateError } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (updateError) {
    return { error: updateError.message };
  }

  // Send email only when the status actually changes
  if (status !== oldStatus && status !== "pending") {
    let subject = "";
    let title = "";
    let message = "";

    if (status === "confirmed") {
      subject = "Appointment Confirmed ✅";
      title = "Your appointment has been confirmed";
      message =
        "Your appointment has been successfully confirmed by the clinic.";
    }

    if (status === "completed") {
      subject = "Appointment Completed 🏁";
      title = "Your appointment has been completed";
      message =
        "Your appointment has been marked as completed. Thank you for choosing our clinic.";
    }

    if (status === "cancelled") {
      subject = "Appointment Cancelled ❌";
      title = "Your appointment has been cancelled";
      message =
        "Unfortunately, your appointment has been cancelled. Please contact the clinic if you have any questions.";
    }

    try {
      const { error: emailError } = await resend.emails.send({
        from: "Dental Clinic <onboarding@resend.dev>",
        to: [appointment.email],
        subject,
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; margin: auto;">
            <h2>${title}</h2>

            <p>
              Hello ${appointment.first_name} ${appointment.last_name},
            </p>

            <p>
              ${message}
            </p>

            <hr />

            <p><strong>Service:</strong> ${appointment.service}</p>

            <p>
              <strong>Date:</strong>
              ${appointment.preferred_date || "Not specified"}
            </p>

            <p>
              <strong>Time:</strong>
              ${appointment.preferred_time || "Not specified"}
            </p>

            <p>
              If you have any questions, please contact the clinic.
            </p>

            <p>Thank you.</p>
          </div>
        `,
      });

      if (emailError) {
        console.error("Resend error:", emailError);

        return {
          error:
            "Appointment status updated, but the email could not be sent.",
        };
      }
    } catch (emailError) {
      console.error("Resend request failed:", emailError);

      return {
        error:
          "Appointment status updated, but the email could not be sent.",
      };
    }
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");

  return { success: true };
}

export async function deleteAppointmentAction(
  id: string
): Promise<AppointmentActionResult> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("appointments")
    .delete()
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/admin/appointments");
  revalidatePath("/admin/dashboard");

  return { success: true };
}