import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/admin/ui";

export default function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  hint?: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-admin-muted dark:text-admin-muted-dark">{label}</p>
          <p className="mt-2 text-2xl font-semibold text-admin-text dark:text-admin-text-dark">
            {value}
          </p>
          {hint && (
            <p className="mt-1 text-xs text-admin-muted dark:text-admin-muted-dark">{hint}</p>
          )}
        </div>
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-admin-accent/10 text-admin-accent dark:text-admin-accent-light">
          <Icon size={19} />
        </div>
      </div>
    </Card>
  );
}
