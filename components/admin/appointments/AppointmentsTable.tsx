"use client";

import { useMemo, useState, useTransition } from "react";
import { Plus, Pencil, Trash2, CalendarClock, Search } from "lucide-react";
import { Card, Badge, Button, EmptyState } from "@/components/admin/ui";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import AppointmentFormModal from "@/components/admin/appointments/AppointmentFormModal";
import { useToast } from "@/components/admin/ToastProvider";
import {
  deleteAppointmentAction,
  updateAppointmentStatusAction,
} from "@/app/admin/(dashboard)/appointments/actions";
import type { Appointment, AppointmentStatus } from "@/lib/supabase/types";

const STATUS_OPTIONS: (AppointmentStatus | "all")[] = [
  "all",
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export default function AppointmentsTable({
  appointments,
}: {
  appointments: Appointment[];
}) {
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Appointment | null | "new">(null);
  const [deleting, setDeleting] = useState<Appointment | null>(null);
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();

  const filtered = useMemo(() => {
    return appointments.filter((a) => {
      const matchesStatus = statusFilter === "all" || a.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        `${a.first_name} ${a.last_name}`.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.service.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [appointments, statusFilter, search]);

  const handleStatusChange = (id: string, status: AppointmentStatus) => {
    startTransition(async () => {
      const result = await updateAppointmentStatusAction(id, status);
      if (result.error) {
        showToast(result.error, "error");
      } else {
        showToast("Status updated");
      }
    });
  };

  const handleDelete = () => {
    if (!deleting) return;
    startTransition(async () => {
      const result = await deleteAppointmentAction(deleting.id);
      if (result.error) {
        showToast(result.error, "error");
      } else {
        showToast("Appointment deleted");
      }
      setDeleting(null);
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-admin-muted" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or service…"
            className="w-full rounded-lg border border-admin-border bg-admin-surface py-2.5 pl-10 pr-3 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as AppointmentStatus | "all")}
          className="rounded-lg border border-admin-border bg-admin-surface px-3 py-2.5 text-sm text-admin-text outline-none focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All statuses" : s[0].toUpperCase() + s.slice(1)}
            </option>
          ))}
        </select>

        <Button onClick={() => setEditing("new")}>
          <Plus size={16} />
          New Appointment
        </Button>
      </div>

      <Card className="overflow-hidden">
        {filtered.length === 0 ? (
          <EmptyState
            icon={<CalendarClock size={22} />}
            title="No appointments found"
            description={
              appointments.length === 0
                ? "New requests submitted from the public site will appear here."
                : "Try adjusting your search or filter."
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-admin-border text-xs uppercase tracking-wide text-admin-muted dark:border-admin-border-dark dark:text-admin-muted-dark">
                  <th className="px-5 py-3 font-medium">Patient</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Requested</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-border dark:divide-admin-border-dark">
                {filtered.map((a) => (
                  <tr key={a.id} className="align-top">
                    <td className="px-5 py-4">
                      <p className="font-medium text-admin-text dark:text-admin-text-dark">
                        {a.first_name} {a.last_name}
                      </p>
                      <p className="text-xs text-admin-muted dark:text-admin-muted-dark">{a.email}</p>
                      {a.phone && (
                        <p className="text-xs text-admin-muted dark:text-admin-muted-dark">{a.phone}</p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-admin-text dark:text-admin-text-dark">{a.service}</td>
                    <td className="px-5 py-4 text-admin-muted dark:text-admin-muted-dark">
                      {new Date(a.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={a.status}
                        disabled={isPending}
                        onChange={(e) =>
                          handleStatusChange(a.id, e.target.value as AppointmentStatus)
                        }
                        className="rounded-lg border-0 bg-transparent text-xs font-medium outline-none focus:ring-2 focus:ring-admin-accent/20"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <div className="mt-1">
                        <Badge variant={a.status}>{a.status}</Badge>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => setEditing(a)}
                          aria-label={`Edit ${a.first_name} ${a.last_name}`}
                          className="rounded-lg p-2 text-admin-muted hover:bg-black/5 hover:text-admin-text dark:hover:bg-white/5 dark:hover:text-admin-text-dark"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => setDeleting(a)}
                          aria-label={`Delete ${a.first_name} ${a.last_name}`}
                          className="rounded-lg p-2 text-admin-muted hover:bg-admin-danger/10 hover:text-admin-danger dark:hover:bg-admin-danger/10"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {editing && (
        <AppointmentFormModal
          appointment={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete this appointment?"
        description={
          deleting
            ? `This will permanently delete the request from ${deleting.first_name} ${deleting.last_name}.`
            : ""
        }
        isPending={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
