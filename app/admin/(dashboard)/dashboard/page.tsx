import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarClock,
  Clock,
  CheckCircle2,
  MessageSquareText,
  Stethoscope,
  Users,
} from "lucide-react";
import { getDashboardStats } from "@/lib/admin/stats";
import StatCard from "@/components/admin/StatCard";
import { Card, Badge, EmptyState } from "@/components/admin/ui";
import AppointmentsTrendChart from "@/components/admin/charts/AppointmentsTrendChart";
import ServiceDistributionChart from "@/components/admin/charts/ServiceDistributionChart";

export const metadata: Metadata = {
  title: "Dashboard — Aurélia Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Requests"
          value={stats.totalAppointments}
          icon={CalendarClock}
          hint="All-time appointment requests"
        />
        <StatCard
          label="Pending"
          value={stats.pendingAppointments}
          icon={Clock}
          hint="Awaiting confirmation"
        />
        <StatCard
          label="Confirmed"
          value={stats.confirmedAppointments}
          icon={CheckCircle2}
          hint="Scheduled visits"
        />
        <StatCard
          label="Unread Messages"
          value={stats.unreadMessages}
          icon={MessageSquareText}
          hint={`${stats.totalMessages} total`}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Services" value={stats.activeServices} icon={Stethoscope} />
        <StatCard label="Team Members" value={stats.activeTeamMembers} icon={Users} />
        <StatCard label="Completed Visits" value={stats.completedAppointments} icon={CheckCircle2} />
        <StatCard label="Total Messages" value={stats.totalMessages} icon={MessageSquareText} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-5">
        <Card className="p-5 xl:col-span-3">
          <h2 className="mb-1 text-sm font-semibold text-admin-text dark:text-admin-text-dark">
            Requests, last 30 days
          </h2>
          <p className="mb-4 text-xs text-admin-muted dark:text-admin-muted-dark">
            Appointment requests submitted via the public site
          </p>
          <AppointmentsTrendChart data={stats.trend} />
        </Card>

        <Card className="p-5 xl:col-span-2">
          <h2 className="mb-1 text-sm font-semibold text-admin-text dark:text-admin-text-dark">
            Requests by service
          </h2>
          <p className="mb-4 text-xs text-admin-muted dark:text-admin-muted-dark">
            Most requested treatments
          </p>
          <ServiceDistributionChart data={stats.serviceDistribution} />
        </Card>
      </div>

      <Card>
        <div className="flex items-center justify-between border-b border-admin-border p-5 dark:border-admin-border-dark">
          <h2 className="text-sm font-semibold text-admin-text dark:text-admin-text-dark">
            Recent appointment requests
          </h2>
          <Link
            href="/admin/appointments"
            className="text-sm font-medium text-admin-accent hover:underline dark:text-admin-accent-light"
          >
            View all
          </Link>
        </div>

        {stats.recentAppointments.length === 0 ? (
          <EmptyState
            icon={<CalendarClock size={22} />}
            title="No requests yet"
            description="New appointment requests submitted from the public site will appear here."
          />
        ) : (
          <div className="divide-y divide-admin-border dark:divide-admin-border-dark">
            {stats.recentAppointments.map((a) => (
              <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
                <div>
                  <p className="text-sm font-medium text-admin-text dark:text-admin-text-dark">
                    {a.first_name} {a.last_name}
                  </p>
                  <p className="text-xs text-admin-muted dark:text-admin-muted-dark">
                    {a.service} · {new Date(a.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <Badge variant={a.status}>{a.status}</Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
