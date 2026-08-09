import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import TeamTable from "@/components/admin/team/TeamTable";

export const metadata: Metadata = {
  title: "Team — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return (
      <div className="rounded-xl border border-admin-danger/30 bg-admin-danger/5 p-6 text-sm text-admin-danger">
        Failed to load team members: {error.message}
      </div>
    );
  }

  return <TeamTable members={data ?? []} />;
}
