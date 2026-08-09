import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ServicesTable from "@/components/admin/services/ServicesTable";

export const metadata: Metadata = {
  title: "Services — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    return (
      <div className="rounded-xl border border-admin-danger/30 bg-admin-danger/5 p-6 text-sm text-admin-danger">
        Failed to load services: {error.message}
      </div>
    );
  }

  return <ServicesTable services={data ?? []} />;
}
