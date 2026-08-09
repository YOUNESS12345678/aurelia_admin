import { z } from "zod";

export const appointmentRequestSchema = z.object({
  first_name: z.string().trim().min(1, "First name is required").max(80),
  last_name: z.string().trim().min(1, "Last name is required").max(80),
  email: z.string().trim().email("Enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  service: z.string().trim().min(1, "Please select a service"),
  message: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
});

export type AppointmentRequestInput = z.infer<typeof appointmentRequestSchema>;

export const appointmentUpdateSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["pending", "confirmed", "completed", "cancelled"]),
  preferred_date: z.string().optional().nullable(),
  preferred_time: z.string().max(40).optional().nullable(),
});

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(1, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens only"),
  description: z.string().trim().min(1, "Description is required").max(2000),
  icon: z.string().trim().min(1).max(60),
  price_from: z
    .union([z.number(), z.nan()])
    .optional()
    .transform((v) => (v === undefined || Number.isNaN(v) ? null : v)),
  is_featured: z.boolean(),
  sort_order: z.number().int(),
  is_active: z.boolean(),
});

export type ServiceInput = z.infer<typeof serviceSchema>;

export const teamMemberSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(1, "Name is required").max(120),
  role: z.string().trim().min(1, "Role is required").max(120),
  bio: z
    .string()
    .trim()
    .max(2000)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  credentials: z
    .string()
    .trim()
    .max(200)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  photo_url: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .max(500)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : null)),
  sort_order: z.number().int(),
  is_active: z.boolean(),
});

export type TeamMemberInput = z.infer<typeof teamMemberSchema>;

export const messageSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Enter a valid email address").max(160),
  phone: z
    .string()
    .trim()
    .max(40)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  subject: z
    .string()
    .trim()
    .max(160)
    .optional()
    .or(z.literal(""))
    .transform((v) => (v ? v : undefined)),
  body: z.string().trim().min(1, "Message is required").max(4000),
});

export type MessageInput = z.infer<typeof messageSchema>;

export const clinicSettingsSchema = z.object({
  clinic_name: z.string().trim().min(1, "Clinic name is required").max(160),
  phone: z.string().trim().min(1, "Phone is required").max(40),
  whatsapp_link: z.string().trim().url("Enter a valid URL").max(300),
  email: z.string().trim().email("Enter a valid email address").max(160),
  address_line1: z.string().trim().min(1, "Address is required").max(200),
  address_line2: z.string().trim().max(200).optional().or(z.literal("")),
  hours_weekday: z.string().trim().min(1).max(80),
  hours_saturday: z.string().trim().min(1).max(80),
  hours_sunday: z.string().trim().min(1).max(80),
});

export type ClinicSettingsInput = z.infer<typeof clinicSettingsSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;
