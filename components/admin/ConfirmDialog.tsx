"use client";

import { AlertTriangle, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";

export default function ConfirmDialog({
  open,
  title,
  description,
  isPending,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  description: string;
  isPending?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative w-full max-w-sm rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-xl dark:border-admin-border-dark dark:bg-admin-surface-dark">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-admin-danger/10 text-admin-danger">
          <AlertTriangle size={20} />
        </div>
        <h2 id="confirm-dialog-title" className="text-base font-semibold text-admin-text dark:text-admin-text-dark">
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-admin-muted dark:text-admin-muted-dark">
          {description}
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="secondary" onClick={onCancel} disabled={isPending}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} disabled={isPending}>
            {isPending && <Loader2 size={16} className="animate-spin" />}
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
