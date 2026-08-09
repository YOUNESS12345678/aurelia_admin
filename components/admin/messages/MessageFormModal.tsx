"use client";

import { useState, useTransition } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import { createMessageAction, updateMessageAction } from "@/app/admin/(dashboard)/messages/actions";
import type { Message } from "@/lib/supabase/types";

export default function MessageFormModal({
  message,
  onClose,
}: {
  message: Message | null;
  onClose: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const { showToast } = useToast();
  const isEdit = !!message;

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    setFormError(null);
    startTransition(async () => {
      const result = isEdit
        ? await updateMessageAction(message!.id, formData)
        : await createMessageAction(formData);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        setFormError(result.error);
        return;
      }
      showToast(isEdit ? "Message updated" : "Message logged");
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-xl dark:border-admin-border-dark dark:bg-admin-surface-dark">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-admin-text dark:text-admin-text-dark">
            {isEdit ? "Edit Message" : "Log a Message"}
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
                defaultValue={message?.name ?? ""}
                required
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              />
              {fieldErrors.name && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                defaultValue={message?.phone ?? ""}
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={message?.email ?? ""}
              required
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.email && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.email}</p>}
          </div>

          <div>
            <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              defaultValue={message?.subject ?? ""}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <div>
            <label htmlFor="body" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Message
            </label>
            <textarea
              id="body"
              name="body"
              rows={4}
              defaultValue={message?.body ?? ""}
              required
              className="w-full resize-none rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.body && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.body}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 size={16} className="animate-spin" />}
              {isEdit ? "Save changes" : "Log message"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
