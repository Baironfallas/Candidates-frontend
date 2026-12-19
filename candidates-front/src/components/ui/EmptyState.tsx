import type { ReactNode } from "react";
import { Card } from "./Card";

type EmptyStateProps = {
  icon: ReactNode;
  message: string;
  action?: ReactNode;
};

export function EmptyState({ icon, message, action }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-4 px-6 py-12 text-center">
      <div className="rounded-full bg-pink-50 p-3 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400">
        {icon}
      </div>
      <p className="max-w-sm text-sm text-slate-600 dark:text-slate-400">{message}</p>
      {action}
    </Card>
  );
}
