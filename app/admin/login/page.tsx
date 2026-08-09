import type { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";

export const metadata: Metadata = {
  title: "Admin Login — Aurélia Dental Studio",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  const { redirectTo } = await searchParams;

  return (
    <div className="admin-shell flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-admin-accent text-white">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="15" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 12C10 12 12 10 16 10C20 10 22 12 22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 16C10 16 12 20 16 20C20 20 22 16 22 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="font-serif text-2xl text-admin-text dark:text-admin-text-dark">
            Aurélia Admin
          </h1>
          <p className="mt-1.5 text-sm text-admin-muted dark:text-admin-muted-dark">
            Sign in to manage your clinic dashboard
          </p>
        </div>

        <div className="rounded-2xl border border-admin-border bg-admin-surface p-6 shadow-sm dark:border-admin-border-dark dark:bg-admin-surface-dark sm:p-8">
          <LoginForm redirectTo={redirectTo || "/admin/dashboard"} />
        </div>

        <p className="mt-6 text-center text-xs text-admin-muted dark:text-admin-muted-dark">
          Portfolio demo dashboard — access is restricted to invited admins.
        </p>
      </div>
    </div>
  );
}
