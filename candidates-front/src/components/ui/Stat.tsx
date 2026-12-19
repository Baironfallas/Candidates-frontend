import type { ReactNode } from "react";
import { Card } from "./Card";

type StatProps = {
  icon: ReactNode;
  label: string;
  value?: number;
};

export function Stat({ icon, label, value }: StatProps) {
  return (
    <Card className="flex flex-col items-center gap-2 p-3 text-center sm:flex-row sm:gap-4 sm:p-5 sm:text-left">
      <div className="rounded-xl bg-gradient-to-br from-orange-500/15 to-pink-600/15 p-2.5 text-pink-600 sm:p-3 dark:text-pink-400">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xl font-bold sm:text-2xl">{value ?? "–"}</p>
        <p className="text-xs leading-tight text-slate-500 sm:text-sm dark:text-slate-400">{label}</p>
      </div>
    </Card>
  );
}
