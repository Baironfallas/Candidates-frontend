import type { ReactNode } from "react";
import SkillsCard from "../components/skills/SkillsCard";
import { Card } from "../components/ui/Card";
import { BriefcaseIcon, ClipboardIcon, SparklesIcon } from "../components/ui/Icons";
import { useMySkills } from "../hooks/useSkills";
import { useMatchingJobOffers, useMyApplications } from "../hooks/useJobOffers";
import { useLanguage } from "../i18n/LanguageContext";
import { getCurrentUser } from "../services/authService";

export default function ProfilePage() {
  const user = getCurrentUser();
  const { t } = useLanguage();
  const { data: skills } = useMySkills();
  const { data: applications } = useMyApplications();
  const { data: matching } = useMatchingJobOffers();

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-orange-500 to-pink-600 sm:h-32" />
        <div className="flex flex-col gap-4 px-6 pb-6 sm:flex-row sm:items-end">
          <img
            src="/avatarZorro.jpg"
            alt={t.avatarAlt}
            className="-mt-12 h-24 w-24 rounded-full border-4 border-white object-cover shadow-md dark:border-slate-900"
          />
          {user && (
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight">
                  {user.name} {user.surname}
                </h1>
                <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-xs font-semibold text-pink-700 dark:bg-pink-500/15 dark:text-pink-300">
                  {user.isAdmin ? t.roleAdmin : t.roleCandidate}
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
            </div>
          )}
        </div>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat icon={<SparklesIcon />} label={t.statSkills} value={skills?.length} />
        <Stat icon={<BriefcaseIcon />} label={t.statMatching} value={matching?.length} />
        <Stat icon={<ClipboardIcon />} label={t.statApplications} value={applications?.length} />
      </div>

      <SkillsCard />
    </div>
  );
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value?: number }) {
  return (
    <Card className="flex items-center gap-4 p-5">
      <div className="rounded-xl bg-gradient-to-br from-orange-500/15 to-pink-600/15 p-3 text-pink-600 dark:text-pink-400">
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold">{value ?? "–"}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </Card>
  );
}
