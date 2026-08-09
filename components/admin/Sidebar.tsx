"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarClock,
  Stethoscope,
  Users,
  MessageSquare,
  Settings,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/appointments", label: "Appointments", icon: CalendarClock },
  { href: "/admin/services", label: "Services", icon: Stethoscope },
  { href: "/admin/team", label: "Team", icon: Users },
  { href: "/admin/messages", label: "Messages", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  mobileOpen,
  onClose,
}: {
  mobileOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  const content = (
    <>
      <div className="flex h-16 items-center gap-2.5 px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin-accent text-white">
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 12C10 12 12 10 16 10C20 10 22 12 22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 16C10 16 12 20 16 20C20 20 22 16 22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <span className="font-serif text-lg font-semibold text-admin-text dark:text-admin-text-dark">
          Aurélia
        </span>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="ml-auto rounded-lg p-1.5 text-admin-muted hover:bg-black/5 lg:hidden dark:hover:bg-white/5"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Admin navigation">
        {navItems.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-admin-accent/10 text-admin-accent dark:bg-admin-accent-light/15 dark:text-admin-accent-light"
                  : "text-admin-muted hover:bg-black/5 hover:text-admin-text dark:text-admin-muted-dark dark:hover:bg-white/5 dark:hover:text-admin-text-dark"
              )}
            >
              <Icon size={18} strokeWidth={active ? 2.4 : 2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-admin-border px-5 py-4 dark:border-admin-border-dark">
        <p className="text-xs text-admin-muted dark:text-admin-muted-dark">
          Portfolio demo dashboard
        </p>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 flex-col border-r border-admin-border bg-admin-surface lg:flex dark:border-admin-border-dark dark:bg-admin-surface-dark">
        {content}
      </aside>

      {/* Mobile sidebar overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        <div
          onClick={onClose}
          className={cn(
            "absolute inset-0 bg-black/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <aside
          className={cn(
            "absolute left-0 top-0 flex h-full w-72 max-w-[85%] flex-col bg-admin-surface transition-transform duration-300 dark:bg-admin-surface-dark",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {content}
        </aside>
      </div>
    </>
  );
}
