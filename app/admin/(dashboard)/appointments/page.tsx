import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import AppointmentsTable from "@/components/admin/appointments/AppointmentsTable";

export const metadata: Metadata = {
  title: "Appointments — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AppointmentsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="rounded-xl border border-admin-danger/30 bg-admin-danger/5 p-6 text-sm text-admin-danger">
        Failed to load appointments: {error.message}
      </div>
    );
  }

  return <AppointmentsTable appointments={data ?? []} />;
}
