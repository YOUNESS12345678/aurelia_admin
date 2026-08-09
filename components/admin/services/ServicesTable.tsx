"use client";

import { useState, useTransition } from "react";
import { Plus, Pencil, Trash2, Stethoscope, Star } from "lucide-react";
import { Card, Badge, Button, EmptyState } from "@/components/admin/ui";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import ServiceFormModal from "@/components/admin/services/ServiceFormModal";
import { useToast } from "@/components/admin/ToastProvider";
import { deleteServiceAction } from "@/app/admin/(dashboard)/services/actions";
import type { Service } from "@/lib/supabase/types";

export default function ServicesTable({ services }: { services: Service[] }) {
  const [editing, setEditing] = useState<Service | null | "new">(null);
  const [deleting, setDeleting] = useState<Service | null>(null);
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleDelete = () => {
    if (!deleting) return;
    startTransition(async () => {
      const result = await deleteServiceAction(deleting.id);
      if (result.error) {
        showToast(result.error, "error");
      } else {
        showToast("Service deleted");
      }
      setDeleting(null);
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setEditing("new")}>
          <Plus size={16} />
          New Service
        </Button>
      </div>

      {services.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Stethoscope size={22} />}
            title="No services yet"
            description="Add your clinic's treatments and services to display them on the public site."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {services
            .slice()
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((s) => (
              <Card key={s.id} className="flex flex-col p-5">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg text-admin-text dark:text-admin-text-dark">
                      {s.title}
                    </h3>
                    {s.is_featured && (
                      <Star size={14} className="fill-admin-warning text-admin-warning" />
                    )}
                  </div>
                  <Badge variant={s.is_active ? "active" : "inactive"}>
                    {s.is_active ? "Active" : "Hidden"}
                  </Badge>
                </div>
                <p className="mb-4 flex-1 text-sm text-admin-muted dark:text-admin-muted-dark">
                  {s.description}
                </p>
                <div className="mb-4 flex items-center justify-between text-sm">
                  <span className="text-admin-muted dark:text-admin-muted-dark">
                    {s.price_from != null ? `From $${s.price_from}` : "No price set"}
                  </span>
                  <span className="text-xs text-admin-muted dark:text-admin-muted-dark">
                    Order: {s.sort_order}
                  </span>
                </div>
                <div className="flex gap-2 border-t border-admin-border pt-4 dark:border-admin-border-dark">
                  <Button variant="secondary" className="flex-1" onClick={() => setEditing(s)}>
                    <Pencil size={14} />
                    Edit
                  </Button>
                  <Button variant="danger" className="!px-3" onClick={() => setDeleting(s)}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </Card>
            ))}
        </div>
      )}

      {editing && (
        <ServiceFormModal
          service={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete this service?"
        description={deleting ? `"${deleting.title}" will be removed permanently.` : ""}
        isPending={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
