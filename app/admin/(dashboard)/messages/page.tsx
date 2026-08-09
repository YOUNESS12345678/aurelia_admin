import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import MessagesTable from "@/components/admin/messages/MessagesTable";

export const metadata: Metadata = {
  title: "Messages — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function MessagesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="rounded-xl border border-admin-danger/30 bg-admin-danger/5 p-6 text-sm text-admin-danger">
        Failed to load messages: {error.message}
      </div>
    );
  }

  return <MessagesTable messages={data ?? []} />;
}
