type SkillChipProps = {
  name: string;
  highlighted?: boolean;
};

export function SkillChip({ name, highlighted }: SkillChipProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        highlighted
          ? "bg-pink-100 text-pink-700 ring-1 ring-pink-300 dark:bg-pink-500/15 dark:text-pink-300 dark:ring-pink-500/40"
          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {name}
    </span>
  );
}
