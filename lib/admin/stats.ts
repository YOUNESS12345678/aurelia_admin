import { createClient } from "@/lib/supabase/server";
import type { Appointment } from "@/lib/supabase/types";

export interface DashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
  totalMessages: number;
  unreadMessages: number;
  activeServices: number;
  activeTeamMembers: number;
  trend: { date: string; count: number }[];
  serviceDistribution: { name: string; count: number }[];
  recentAppointments: Appointment[];
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 29);
  thirtyDaysAgo.setHours(0, 0, 0, 0);

  const [
    appointmentsRes,
    messagesCountRes,
    unreadMessagesRes,
    activeServicesRes,
    activeTeamRes,
    recentAppointmentsRes,
  ] = await Promise.all([
    supabase.from("appointments").select("id, status, service, created_at"),
    supabase.from("messages").select("id", { count: "exact", head: true }),
    supabase
      .from("messages")
      .select("id", { count: "exact", head: true })
      .eq("is_read", false),
    supabase
      .from("services")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    supabase
      .from("team_members")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    supabase
      .from("appointments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const appointments = appointmentsRes.data ?? [];

  const pendingAppointments = appointments.filter((a) => a.status === "pending").length;
  const confirmedAppointments = appointments.filter((a) => a.status === "confirmed").length;
  const completedAppointments = appointments.filter((a) => a.status === "completed").length;

  // Build a 30-day trend, filling in zero-days so the chart has no gaps.
  const trendMap = new Map<string, number>();
  for (let i = 0; i < 30; i++) {
    const d = new Date(thirtyDaysAgo);
    d.setDate(d.getDate() + i);
    trendMap.set(d.toISOString().slice(0, 10), 0);
  }
  for (const a of appointments) {
    const day = a.created_at.slice(0, 10);
    if (trendMap.has(day)) {
      trendMap.set(day, (trendMap.get(day) ?? 0) + 1);
    }
  }
  const trend = Array.from(trendMap.entries()).map(([date, count]) => ({
    date,
    count,
  }));

  // Service distribution
  const serviceMap = new Map<string, number>();
  for (const a of appointments) {
    serviceMap.set(a.service, (serviceMap.get(a.service) ?? 0) + 1);
  }
  const serviceDistribution = Array.from(serviceMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    totalAppointments: appointments.length,
    pendingAppointments,
    confirmedAppointments,
    completedAppointments,
    totalMessages: messagesCountRes.count ?? 0,
    unreadMessages: unreadMessagesRes.count ?? 0,
    activeServices: activeServicesRes.count ?? 0,
    activeTeamMembers: activeTeamRes.count ?? 0,
    trend,
    serviceDistribution,
    recentAppointments: recentAppointmentsRes.data ?? [],
  };
}
