"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Menu, LogOut } from "lucide-react";
import Sidebar from "@/components/admin/Sidebar";
import DarkModeToggle from "@/components/admin/DarkModeToggle";
import { ToastProvider } from "@/components/admin/ToastProvider";
import { logout } from "@/app/admin/login/actions";
import { cn } from "@/lib/cn";

const DARK_MODE_STORAGE_KEY = "aurelia-admin-dark-mode";

const PAGE_TITLES: Record<string, string> = {
  "/admin/dashboard": "Dashboard",
  "/admin/appointments": "Appointments",
  "/admin/services": "Services",
  "/admin/team": "Team",
  "/admin/messages": "Messages",
  "/admin/settings": "Clinic Settings",
};

export default function AdminShell({
  children,
  userEmail,
  defaultDarkMode,
}: {
  children: ReactNode;
  userEmail: string;
  defaultDarkMode: boolean;
}) {
  const pathname = usePathname();
  const pageTitle = PAGE_TITLES[pathname] || "Admin";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(defaultDarkMode);
  const [hydrated, setHydrated] = useState(false);

  // Read the saved preference on mount (client-only; avoids SSR/client mismatch
  // by rendering the server-provided default until hydrated).
  useEffect(() => {
    const saved = window.localStorage.getItem(DARK_MODE_STORAGE_KEY);
    if (saved !== null) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a client-only preference (localStorage) after mount; unavoidable, guarded by `hydrated`
      setIsDark(saved === "true");
    }
    setHydrated(true);
  }, []);

  const toggleDark = () => {
    setIsDark((prev) => {
      const next = !prev;
      window.localStorage.setItem(DARK_MODE_STORAGE_KEY, String(next));
      return next;
    });
  };

  return (
    <div
      className={cn(
        "admin-shell min-h-screen font-sans",
        hydrated && isDark && "dark"
      )}
    >
      <ToastProvider>
        <div className="flex min-h-screen">
          <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-admin-border bg-admin-surface/95 px-4 backdrop-blur sm:px-6 dark:border-admin-border-dark dark:bg-admin-surface-dark/95">
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="rounded-lg p-2 text-admin-muted hover:bg-black/5 lg:hidden dark:hover:bg-white/5"
              >
                <Menu size={20} />
              </button>

              <h1 className="min-w-0 flex-1 truncate text-base font-semibold text-admin-text sm:text-lg dark:text-admin-text-dark">
                {pageTitle}
              </h1>

              <DarkModeToggle isDark={hydrated && isDark} onToggle={toggleDark} />

              <div className="hidden items-center gap-3 border-l border-admin-border pl-3 sm:flex dark:border-admin-border-dark">
                <span className="max-w-[160px] truncate text-sm text-admin-muted dark:text-admin-muted-dark">
                  {userEmail}
                </span>
                <form action={logout}>
                  <button
                    type="submit"
                    aria-label="Log out"
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-admin-muted transition-colors hover:bg-admin-danger/10 hover:text-admin-danger dark:text-admin-muted-dark"
                  >
                    <LogOut size={17} />
                  </button>
                </form>
              </div>
            </header>

            <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
          </div>
        </div>
      </ToastProvider>
    </div>
  );
}
