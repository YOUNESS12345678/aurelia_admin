"use client";

import { useState, useTransition } from "react";
import { Loader2, Save } from "lucide-react";
import { Card, Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import { updateClinicSettingsAction } from "@/app/admin/(dashboard)/settings/actions";
import type { ClinicSettings } from "@/lib/supabase/types";

export default function ClinicSettingsForm({ settings }: { settings: ClinicSettings }) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { showToast } = useToast();

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    startTransition(async () => {
      const result = await updateClinicSettingsAction(formData);
      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        showToast(result.error, "error");
        return;
      }
      showToast("Clinic settings saved");
    });
  };

  return (
    <Card className="p-6">
      <h2 className="mb-1 text-sm font-semibold text-admin-text dark:text-admin-text-dark">
        Clinic Information
      </h2>
      <p className="mb-5 text-xs text-admin-muted dark:text-admin-muted-dark">
        Shown across the public site (footer, contact section, location map)
      </p>

      <form action={handleSubmit} className="space-y-4" noValidate>
        <Field
          label="Clinic name"
          name="clinic_name"
          defaultValue={settings.clinic_name}
          error={fieldErrors.clinic_name}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Phone" name="phone" defaultValue={settings.phone} error={fieldErrors.phone} />
          <Field label="Email" name="email" type="email" defaultValue={settings.email} error={fieldErrors.email} />
        </div>

        <Field
          label="WhatsApp link"
          name="whatsapp_link"
          defaultValue={settings.whatsapp_link}
          error={fieldErrors.whatsapp_link}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Address line 1" name="address_line1" defaultValue={settings.address_line1} error={fieldErrors.address_line1} />
          <Field label="Address line 2" name="address_line2" defaultValue={settings.address_line2} />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Weekday hours" name="hours_weekday" defaultValue={settings.hours_weekday} />
          <Field label="Saturday hours" name="hours_saturday" defaultValue={settings.hours_saturday} />
          <Field label="Sunday hours" name="hours_sunday" defaultValue={settings.hours_sunday} />
        </div>

        <label className="flex items-center gap-2 text-sm text-admin-text dark:text-admin-text-dark">
          <input
            type="checkbox"
            name="dark_mode_default"
            defaultChecked={settings.dark_mode_default}
            className="h-4 w-4 rounded border-admin-border text-admin-accent focus:ring-admin-accent/30"
          />
          Default new admin sessions to dark mode
        </label>

        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save Settings
          </Button>
        </div>
      </form>
    </Card>
  );
}

function Field({
  label,
  name,
  type = "text",
  defaultValue,
  error,
}: {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  error?: string;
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
        className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
      />
      {error && <p className="mt-1.5 text-xs text-admin-danger">{error}</p>}
    </div>
  );
}
