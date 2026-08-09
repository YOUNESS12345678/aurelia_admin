"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Plus, Pencil, Trash2, Users, UserRound } from "lucide-react";
import { Card, Badge, Button, EmptyState } from "@/components/admin/ui";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import TeamMemberFormModal from "@/components/admin/team/TeamMemberFormModal";
import { useToast } from "@/components/admin/ToastProvider";
import { deleteTeamMemberAction } from "@/app/admin/(dashboard)/team/actions";
import type { TeamMember } from "@/lib/supabase/types";

export default function TeamTable({ members }: { members: TeamMember[] }) {
  const [editing, setEditing] = useState<TeamMember | null | "new">(null);
  const [deleting, setDeleting] = useState<TeamMember | null>(null);
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleDelete = () => {
    if (!deleting) return;
    startTransition(async () => {
      const result = await deleteTeamMemberAction(deleting.id);
      if (result.error) {
        showToast(result.error, "error");
      } else {
        showToast("Team member removed");
      }
      setDeleting(null);
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setEditing("new")}>
          <Plus size={16} />
          Add Team Member
        </Button>
      </div>

      {members.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Users size={22} />}
            title="No team members yet"
            description="Add your doctors and staff to display them on the public site."
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {members
            .slice()
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((m) => (
              <Card key={m.id} className="flex flex-col items-center p-6 text-center">
                <div className="mb-3 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-admin-accent/10 text-admin-accent dark:text-admin-accent-light">
                  {m.photo_url ? (
                    <Image
                      src={m.photo_url}
                      alt={m.name}
                      width={64}
                      height={64}
                      className="h-full w-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <UserRound size={26} />
                  )}
                </div>
                <h3 className="font-serif text-base text-admin-text dark:text-admin-text-dark">
                  {m.name}
                </h3>
                <p className="text-xs text-admin-muted dark:text-admin-muted-dark">{m.role}</p>
                {m.credentials && (
                  <p className="mt-0.5 text-xs text-admin-muted dark:text-admin-muted-dark">
                    {m.credentials}
                  </p>
                )}
                <div className="mt-3">
                  <Badge variant={m.is_active ? "active" : "inactive"}>
                    {m.is_active ? "Active" : "Hidden"}
                  </Badge>
                </div>
                <div className="mt-4 flex w-full gap-2 border-t border-admin-border pt-4 dark:border-admin-border-dark">
                  <Button variant="secondary" className="flex-1" onClick={() => setEditing(m)}>
                    <Pencil size={14} />
                    Edit
                  </Button>
                  <Button variant="danger" className="!px-3" onClick={() => setDeleting(m)}>
                    <Trash2 size={14} />
                  </Button>
                </div>
              </Card>
            ))}
        </div>
      )}

      {editing && (
        <TeamMemberFormModal
          member={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
        />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Remove this team member?"
        description={deleting ? `"${deleting.name}" will be removed permanently.` : ""}
        isPending={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
