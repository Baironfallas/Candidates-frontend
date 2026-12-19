import { useMySkills, useSkills } from "../../hooks/useSkills";
import { useToggleUserSkill } from "../../hooks/useToggleUserSkill";
import { useLanguage } from "../../i18n/LanguageContext";

export default function SkillsCard() {
  const { data: allSkills, isLoading, isError } = useSkills();
  const { data: selected = [] } = useMySkills();
  const { addSkill, removeSkill } = useToggleUserSkill();
  const { t } = useLanguage();
  const isSaving = addSkill.isPending || removeSkill.isPending;

  if (isLoading) return <div>{t.skillsLoading}</div>;
  if (isError) return <div>{t.skillsError}</div>;

  const toggleSkill = (skillId: number) => {
    if (selected.includes(skillId)) {
      removeSkill.mutate(skillId);
    } else {
      addSkill.mutate(skillId);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 w-full max-w-[300px] shadow-md border border-gray-200">
      <h3 className="text-center text-xl font-semibold text-gray-800 mb-3">
        {t.skillsTitle}
      </h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {allSkills?.map((skill) => {
          const isActive = selected.includes(skill.skillId);

          return (
            <button
              key={skill.skillId}
              onClick={() => toggleSkill(skill.skillId)}
              disabled={isSaving}
              aria-pressed={isActive}
              className={`px-3 py-1 rounded-full text-sm font-medium border transition-all duration-200 disabled:opacity-60 disabled:cursor-wait
                ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-pink-600 text-white border-transparent shadow"
                    : "bg-white text-gray-800 border-gray-400 hover:border-orange-400 hover:text-orange-500"
                }`}
            >
              {skill.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
