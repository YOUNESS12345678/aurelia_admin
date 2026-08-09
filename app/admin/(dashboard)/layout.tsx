import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/admin/AdminShell";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // Defense in depth: middleware already redirects unauthenticated visitors,
  // but every protected layout re-checks the session directly too.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  const { data: settings } = await supabase
    .from("clinic_settings")
    .select("dark_mode_default")
    .single();

  return (
    <AdminShell
      userEmail={user.email ?? "Admin"}
      defaultDarkMode={settings?.dark_mode_default ?? false}
    >
      {children}
    </AdminShell>
  );
}
