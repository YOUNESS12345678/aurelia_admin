"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { CheckCircle2, XCircle, X } from "lucide-react";
import { cn } from "@/lib/cn";

interface Toast {
  id: number;
  message: string;
  variant: "success" | "error";
}

interface ToastContextValue {
  showToast: (message: string, variant?: "success" | "error") => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (message: string, variant: "success" | "error" = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, variant }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "pointer-events-auto flex w-80 max-w-[90vw] items-start gap-3 rounded-xl border p-4 shadow-lg backdrop-blur",
              toast.variant === "success"
                ? "border-admin-success/20 bg-admin-surface text-admin-text dark:border-admin-success/30 dark:bg-admin-surface-dark dark:text-admin-text-dark"
                : "border-admin-danger/20 bg-admin-surface text-admin-text dark:border-admin-danger/30 dark:bg-admin-surface-dark dark:text-admin-text-dark"
            )}
          >
            {toast.variant === "success" ? (
              <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-admin-success" />
            ) : (
              <XCircle size={20} className="mt-0.5 flex-shrink-0 text-admin-danger" />
            )}
            <p className="flex-1 text-sm">{toast.message}</p>
            <button
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
              className="text-admin-muted hover:text-admin-text dark:hover:text-admin-text-dark"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
