"use client";

import { useState, useTransition } from "react";
import { Plus, Pencil, Trash2, MailOpen, Mail, MessageSquareText } from "lucide-react";
import { Card, Badge, Button, EmptyState } from "@/components/admin/ui";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import MessageFormModal from "@/components/admin/messages/MessageFormModal";
import { useToast } from "@/components/admin/ToastProvider";
import { deleteMessageAction, toggleMessageReadAction } from "@/app/admin/(dashboard)/messages/actions";
import type { Message } from "@/lib/supabase/types";

export default function MessagesTable({ messages }: { messages: Message[] }) {
  const [editing, setEditing] = useState<Message | null | "new">(null);
  const [deleting, setDeleting] = useState<Message | null>(null);
  const [isPending, startTransition] = useTransition();
  const { showToast } = useToast();

  const handleToggleRead = (m: Message) => {
    startTransition(async () => {
      const result = await toggleMessageReadAction(m.id, !m.is_read);
      if (result.error) showToast(result.error, "error");
    });
  };

  const handleDelete = () => {
    if (!deleting) return;
    startTransition(async () => {
      const result = await deleteMessageAction(deleting.id);
      if (result.error) {
        showToast(result.error, "error");
      } else {
        showToast("Message deleted");
      }
      setDeleting(null);
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setEditing("new")}>
          <Plus size={16} />
          Log Message
        </Button>
      </div>

      <Card className="overflow-hidden">
        {messages.length === 0 ? (
          <EmptyState
            icon={<MessageSquareText size={22} />}
            title="No messages yet"
            description="Inquiries submitted from the public site's contact form will appear here."
          />
        ) : (
          <div className="divide-y divide-admin-border dark:divide-admin-border-dark">
            {messages.map((m) => (
              <div key={m.id} className={`flex flex-wrap items-start gap-4 p-5 ${!m.is_read ? "bg-admin-accent/[0.03]" : ""}`}>
                <button
                  onClick={() => handleToggleRead(m)}
                  disabled={isPending}
                  aria-label={m.is_read ? "Mark as unread" : "Mark as read"}
                  className="mt-0.5 flex-shrink-0 text-admin-muted hover:text-admin-accent dark:hover:text-admin-accent-light"
                >
                  {m.is_read ? <MailOpen size={18} /> : <Mail size={18} className="text-admin-accent dark:text-admin-accent-light" />}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-admin-text dark:text-admin-text-dark">{m.name}</p>
                    <span className="text-xs text-admin-muted dark:text-admin-muted-dark">{m.email}</span>
                    {!m.is_read && <Badge variant="unread">New</Badge>}
                  </div>
                  {m.subject && (
                    <p className="mt-1 text-sm font-medium text-admin-text dark:text-admin-text-dark">
                      {m.subject}
                    </p>
                  )}
                  <p className="mt-1 whitespace-pre-wrap text-sm text-admin-muted dark:text-admin-muted-dark">
                    {m.body}
                  </p>
                  <p className="mt-2 text-xs text-admin-muted dark:text-admin-muted-dark">
                    {new Date(m.created_at).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>

                <div className="flex flex-shrink-0 gap-1.5">
                  <button
                    onClick={() => setEditing(m)}
                    aria-label={`Edit message from ${m.name}`}
                    className="rounded-lg p-2 text-admin-muted hover:bg-black/5 hover:text-admin-text dark:hover:bg-white/5 dark:hover:text-admin-text-dark"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeleting(m)}
                    aria-label={`Delete message from ${m.name}`}
                    className="rounded-lg p-2 text-admin-muted hover:bg-admin-danger/10 hover:text-admin-danger dark:hover:bg-admin-danger/10"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {editing && (
        <MessageFormModal message={editing === "new" ? null : editing} onClose={() => setEditing(null)} />
      )}

      <ConfirmDialog
        open={!!deleting}
        title="Delete this message?"
        description={deleting ? `The message from ${deleting.name} will be removed permanently.` : ""}
        isPending={isPending}
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
