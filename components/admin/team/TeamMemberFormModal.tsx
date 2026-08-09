"use client";

import { useState, useTransition } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import { createTeamMemberAction, updateTeamMemberAction } from "@/app/admin/(dashboard)/team/actions";
import type { TeamMember } from "@/lib/supabase/types";

export default function TeamMemberFormModal({
  member,
  onClose,
}: {
  member: TeamMember | null;
  onClose: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { showToast } = useToast();
  const isEdit = !!member;

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    setFormError(null);
    startTransition(async () => {
      const result = isEdit
        ? await updateTeamMemberAction(member!.id, formData)
        : await createTeamMemberAction(formData);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        setFormError(result.error);
        return;
      }
      showToast(isEdit ? "Team member updated" : "Team member added");
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-xl dark:border-admin-border-dark dark:bg-admin-surface-dark">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-admin-text dark:text-admin-text-dark">
            {isEdit ? "Edit Team Member" : "New Team Member"}
          </h2>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-admin-muted hover:bg-black/5 dark:hover:bg-white/5">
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
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
                Name
              </label>
              <input
                id="name"
                name="name"
                defaultValue={member?.name ?? ""}
                required
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              />
              {fieldErrors.name && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="role" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
                Role
              </label>
              <input
                id="role"
                name="role"
                defaultValue={member?.role ?? ""}
                required
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              />
              {fieldErrors.role && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.role}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="credentials" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Credentials
            </label>
            <input
              id="credentials"
              name="credentials"
              placeholder="e.g. DDS, AACD Fellow"
              defaultValue={member?.credentials ?? ""}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <div>
            <label htmlFor="bio" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Bio
            </label>
            <textarea
              id="bio"
              name="bio"
              rows={3}
              defaultValue={member?.bio ?? ""}
              className="w-full resize-none rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <div>
            <label htmlFor="photo_url" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Photo URL
            </label>
            <input
              id="photo_url"
              name="photo_url"
              placeholder="https://…"
              defaultValue={member?.photo_url ?? ""}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.photo_url && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.photo_url}</p>}
          </div>

          <div>
            <label htmlFor="sort_order" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Sort order
            </label>
            <input
              id="sort_order"
              name="sort_order"
              type="number"
              defaultValue={member?.sort_order ?? 0}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-admin-text dark:text-admin-text-dark">
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={member?.is_active ?? true}
              className="h-4 w-4 rounded border-admin-border text-admin-accent focus:ring-admin-accent/30"
            />
            Visible on public site
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 size={16} className="animate-spin" />}
              {isEdit ? "Save changes" : "Add team member"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
