"use client";

import { useState, useTransition } from "react";
import { Loader2, UserPlus } from "lucide-react";
import { Card, Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import { inviteAdminAction } from "@/app/admin/(dashboard)/settings/actions";

export default function InviteAdminForm() {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { showToast } = useToast();

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    startTransition(async () => {
      const result = await inviteAdminAction(formData);
      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        showToast(result.error, "error");
        return;
      }
      showToast("Invitation sent");
      (document.getElementById("invite-admin-form") as HTMLFormElement)?.reset();
    });
  };

  return (
    <Card className="p-6">
      <h2 className="mb-1 text-sm font-semibold text-admin-text dark:text-admin-text-dark">
        Invite an Admin
      </h2>
      <p className="mb-5 text-xs text-admin-muted dark:text-admin-muted-dark">
        Sends an email invite. The recipient sets their own password and gets full dashboard access.
      </p>

      <form id="invite-admin-form" action={handleSubmit} className="space-y-4" noValidate>
        <div>
          <label htmlFor="full_name" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
            Full name
          </label>
          <input
            id="full_name"
            name="full_name"
            required
            className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
          />
          {fieldErrors.full_name && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.full_name}</p>}
        </div>
        <div>
          <label htmlFor="invite_email" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
            Email
          </label>
          <input
            id="invite_email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
          />
          {fieldErrors.email && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.email}</p>}
        </div>
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={isPending}>
            {isPending ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
            Send Invite
          </Button>
        </div>
      </form>
    </Card>
  );
}
