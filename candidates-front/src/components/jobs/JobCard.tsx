import type { JobOffer } from "../../types/jobOffer";
import { useLanguage } from "../../i18n/LanguageContext";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { CheckIcon } from "../ui/Icons";
import { SkillChip } from "../ui/SkillChip";

type JobCardProps = {
  offer: JobOffer;
  onApply: () => void;
  isApplying?: boolean;
  isApplied?: boolean;
  mySkills?: Set<string>;
};

export function JobCard({ offer, onApply, isApplying, isApplied, mySkills }: JobCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="flex flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-pink-600 text-lg font-bold text-white">
          {offer.companyName.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug">{offer.position}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{offer.companyName}</p>
        </div>
      </div>

      <p className="mt-4 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">{offer.description}</p>

      {offer.skills.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5" aria-label={t.skillsLabel}>
          {offer.skills.map((skill) => (
            <SkillChip key={skill} name={skill} highlighted={mySkills?.has(skill)} />
          ))}
        </div>
      )}

      <div className="mt-auto flex justify-end pt-5">
        {isApplied ? (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <CheckIcon className="h-4 w-4" />
            {t.applied}
          </span>
        ) : (
          <Button onClick={onApply} disabled={isApplying}>
            {isApplying ? t.applying : t.apply}
          </Button>
        )}
      </div>
    </Card>
  );
}
