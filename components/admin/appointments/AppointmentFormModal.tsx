"use client";

import { useState, useTransition } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import {
  createAppointmentAction,
  updateAppointmentAction,
} from "@/app/admin/(dashboard)/appointments/actions";
import type { Appointment } from "@/lib/supabase/types";

const SERVICE_OPTIONS = [
  "Cosmetic Dentistry",
  "Porcelain Veneers",
  "Dental Implants",
  "Invisalign",
  "Teeth Whitening",
  "General & Preventive Care",
];

export default function AppointmentFormModal({
  appointment,
  onClose,
}: {
  appointment: Appointment | null;
  onClose: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { showToast } = useToast();
  const isEdit = !!appointment;

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    setFormError(null);
    startTransition(async () => {
      const result = isEdit
        ? await updateAppointmentAction(appointment!.id, formData)
        : await createAppointmentAction(formData);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        setFormError(result.error);
        return;
      }
      showToast(isEdit ? "Appointment updated" : "Appointment created");
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-xl dark:border-admin-border-dark dark:bg-admin-surface-dark">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-admin-text dark:text-admin-text-dark">
            {isEdit ? "Edit Appointment" : "New Appointment"}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-admin-muted hover:bg-black/5 dark:hover:bg-white/5"
          >
            <X size={18} />
          </button>
        </div>

        {formError && (
          <div className="mb-4 rounded-lg border border-admin-danger/30 bg-admin-danger/5 px-4 py-3 text-sm text-admin-danger">
            {formError}
          </div>
        )}

        <form action={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="First name"
              name="first_name"
              defaultValue={appointment?.first_name}
              error={fieldErrors.first_name}
              required
            />
            <Field
              label="Last name"
              name="last_name"
              defaultValue={appointment?.last_name}
              error={fieldErrors.last_name}
              required
            />
          </div>

          <Field
            label="Email"
            name="email"
            type="email"
            defaultValue={appointment?.email}
            error={fieldErrors.email}
            required
          />
          <Field
            label="Phone"
            name="phone"
            defaultValue={appointment?.phone ?? ""}
            error={fieldErrors.phone}
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Service
            </label>
            <select
              name="service"
              defaultValue={appointment?.service ?? SERVICE_OPTIONS[0]}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            >
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Preferred date"
              name="preferred_date"
              type="date"
              defaultValue={appointment?.preferred_date ?? ""}
            />
            <Field
              label="Preferred time"
              name="preferred_time"
              placeholder="e.g. 2:00 PM"
              defaultValue={appointment?.preferred_time ?? ""}
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Status
            </label>
            <select
              name="status"
              defaultValue={appointment?.status ?? "pending"}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Notes
            </label>
            <textarea
              name="message"
              rows={3}
              defaultValue={appointment?.message ?? ""}
              className="w-full resize-none rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 size={16} className="animate-spin" />}
              {isEdit ? "Save changes" : "Create appointment"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  error,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        placeholder={placeholder}
        aria-invalid={!!error}
        className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
      />
      {error && <p className="mt-1.5 text-xs text-admin-danger">{error}</p>}
    </div>
  );
}
