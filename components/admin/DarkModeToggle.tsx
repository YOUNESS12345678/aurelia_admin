"use client";

import { Moon, Sun } from "lucide-react";

export default function DarkModeToggle({
  isDark,
  onToggle,
}: {
  isDark: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="flex h-9 w-9 items-center justify-center rounded-lg text-admin-muted transition-colors hover:bg-black/5 hover:text-admin-text dark:text-admin-muted-dark dark:hover:bg-white/5 dark:hover:text-admin-text-dark"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
