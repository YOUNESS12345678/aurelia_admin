import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import ClinicSettingsForm from "@/components/admin/settings/ClinicSettingsForm";
import InviteAdminForm from "@/components/admin/settings/InviteAdminForm";

export const metadata: Metadata = {
  title: "Settings — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: settings, error } = await supabase
    .from("clinic_settings")
    .select("*")
    .single();

  if (error || !settings) {
    return (
      <div className="rounded-xl border border-admin-danger/30 bg-admin-danger/5 p-6 text-sm text-admin-danger">
        Failed to load clinic settings: {error?.message ?? "No settings row found."}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <ClinicSettingsForm settings={settings} />
      <InviteAdminForm />
    </div>
  );
}
