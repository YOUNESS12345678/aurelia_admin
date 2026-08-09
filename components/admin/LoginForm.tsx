"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login, type LoginFormState } from "@/app/admin/login/actions";
import { Lock, Mail, Loader2 } from "lucide-react";

const initialState: LoginFormState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-admin-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-admin-accent-light disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {pending && <Loader2 size={16} className="animate-spin" />}
      {pending ? "Signing in…" : "Sign In"}
    </button>
  );
}

export default function LoginForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <input type="hidden" name="redirectTo" value={redirectTo} />

      {state.error && (
        <div
          role="alert"
          className="rounded-lg border border-admin-danger/30 bg-admin-danger/5 px-4 py-3 text-sm text-admin-danger dark:border-admin-danger/40"
        >
          {state.error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
          Email
        </label>
        <div className="relative">
          <Mail size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-admin-muted" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!state.fieldErrors?.email}
            aria-describedby={state.fieldErrors?.email ? "email-error" : undefined}
            className="w-full rounded-lg border border-admin-border bg-admin-surface py-2.5 pl-10 pr-3 text-sm text-admin-text outline-none transition-colors focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            placeholder="you@clinic.com"
          />
        </div>
        {state.fieldErrors?.email && (
          <p id="email-error" className="mt-1.5 text-xs text-admin-danger">
            {state.fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-admin-text dark:text-admin-text-dark">
          Password
        </label>
        <div className="relative">
          <Lock size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-admin-muted" />
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            aria-invalid={!!state.fieldErrors?.password}
            aria-describedby={state.fieldErrors?.password ? "password-error" : undefined}
            className="w-full rounded-lg border border-admin-border bg-admin-surface py-2.5 pl-10 pr-3 text-sm text-admin-text outline-none transition-colors focus:border-admin-accent focus:ring-2 focus:ring-admin-accent/20 dark:border-admin-border-dark dark:bg-admin-surface-dark dark:text-admin-text-dark"
            placeholder="••••••••"
          />
        </div>
        {state.fieldErrors?.password && (
          <p id="password-error" className="mt-1.5 text-xs text-admin-danger">
            {state.fieldErrors.password}
          </p>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}
