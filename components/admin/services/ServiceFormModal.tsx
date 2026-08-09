"use client";

import { useState, useTransition } from "react";
import { X, Loader2 } from "lucide-react";
import { Button } from "@/components/admin/ui";
import { useToast } from "@/components/admin/ToastProvider";
import { createServiceAction, updateServiceAction } from "@/app/admin/(dashboard)/services/actions";
import type { Service } from "@/lib/supabase/types";

const ICON_OPTIONS = [
  "Sparkles",
  "Gem",
  "SmilePlus",
  "ScanFace",
  "Sun",
  "HeartPulse",
  "Stethoscope",
  "ShieldCheck",
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export default function ServiceFormModal({
  service,
  onClose,
}: {
  service: Service | null;
  onClose: () => void;
}) {
  const [isPending, startTransition] = useTransition();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [title, setTitle] = useState(service?.title ?? "");
  const [slug, setSlug] = useState(service?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!service);
  const { showToast } = useToast();
  const isEdit = !!service;

  const handleSubmit = (formData: FormData) => {
    setFieldErrors({});
    setFormError(null);
    startTransition(async () => {
      const result = isEdit
        ? await updateServiceAction(service!.id, formData)
        : await createServiceAction(formData);

      if (result.fieldErrors) {
        setFieldErrors(result.fieldErrors);
        return;
      }
      if (result.error) {
        setFormError(result.error);
        return;
      }
      showToast(isEdit ? "Service updated" : "Service created");
      onClose();
    });
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-xl dark:border-admin-border-dark dark:bg-admin-surface-dark">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-base font-semibold text-admin-text dark:text-admin-text-dark">
            {isEdit ? "Edit Service" : "New Service"}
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
          <div>
            <label htmlFor="title" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Title
            </label>
            <input
              id="title"
              name="title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              required
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.title && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.title}</p>}
          </div>

          <div>
            <label htmlFor="slug" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Slug
            </label>
            <input
              id="slug"
              name="slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(slugify(e.target.value));
              }}
              required
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.slug && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.slug}</p>}
          </div>

          <div>
            <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              defaultValue={service?.description ?? ""}
              required
              className="w-full resize-none rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
            {fieldErrors.description && <p className="mt-1.5 text-xs text-admin-danger">{fieldErrors.description}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="icon" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
                Icon
              </label>
              <select
                id="icon"
                name="icon"
                defaultValue={service?.icon ?? ICON_OPTIONS[0]}
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              >
                {ICON_OPTIONS.map((i) => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="price_from" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
                Starting price ($)
              </label>
              <input
                id="price_from"
                name="price_from"
                type="number"
                min="0"
                step="0.01"
                defaultValue={service?.price_from ?? ""}
                className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
              />
            </div>
          </div>

          <div>
            <label htmlFor="sort_order" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
              Sort order
            </label>
            <input
              id="sort_order"
              name="sort_order"
              type="number"
              defaultValue={service?.sort_order ?? 0}
              className="w-full rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            />
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-admin-text dark:text-admin-text-dark">
              <input
                type="checkbox"
                name="is_featured"
                defaultChecked={service?.is_featured ?? false}
                className="h-4 w-4 rounded border-admin-border text-admin-accent focus:ring-admin-accent/30"
              />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm text-admin-text dark:text-admin-text-dark">
              <input
                type="checkbox"
                name="is_active"
                defaultChecked={service?.is_active ?? true}
                className="h-4 w-4 rounded border-admin-border text-admin-accent focus:ring-admin-accent/30"
              />
              Visible on public site
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={onClose} disabled={isPending}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending && <Loader2 size={16} className="animate-spin" />}
              {isEdit ? "Save changes" : "Create service"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
