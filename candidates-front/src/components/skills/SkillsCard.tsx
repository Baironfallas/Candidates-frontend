import { useMySkills, useSkills } from "../../hooks/useSkills";
import { useToggleUserSkill } from "../../hooks/useToggleUserSkill";
import { useLanguage } from "../../i18n/LanguageContext";
import { Card } from "../ui/Card";
import { CheckIcon } from "../ui/Icons";
import { Skeleton } from "../ui/Skeleton";

export default function SkillsCard() {
  const { data: allSkills, isLoading, isError } = useSkills();
  const { data: mySkills = [] } = useMySkills();
  const { addSkill, removeSkill } = useToggleUserSkill();
  const { t } = useLanguage();
  const isSaving = addSkill.isPending || removeSkill.isPending;
  const selected = new Set(mySkills.map((skill) => skill.skillId));

  const toggleSkill = (skillId: number) => {
    if (selected.has(skillId)) {
      removeSkill.mutate(skillId);
    } else {
      addSkill.mutate(skillId);
    }
  };

  return (
    <Card className="p-6">
      <h2 className="text-lg font-semibold">{t.skillsTitle}</h2>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.skillsHint}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {isLoading &&
          Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-9 w-24 rounded-full" />)}

        {isError && <p className="text-sm text-red-600 dark:text-red-400">{t.skillsError}</p>}

        {allSkills?.map((skill) => {
          const isActive = selected.has(skill.skillId);

          return (
            <button
              key={skill.skillId}
              type="button"
              onClick={() => toggleSkill(skill.skillId)}
              disabled={isSaving}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-medium transition disabled:cursor-wait disabled:opacity-60 ${
                isActive
                  ? "border-transparent bg-gradient-to-r from-orange-500 to-pink-600 text-white shadow-sm"
                  : "border-slate-300 text-slate-700 hover:border-pink-400 hover:text-pink-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-pink-500 dark:hover:text-pink-400"
              }`}
            >
              {isActive && <CheckIcon className="h-4 w-4" />}
              {skill.name}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
