import { useState, useEffect } from "react";
import { useHabilities } from "../../hooks/useHability";
import { useToggleUserSkill } from "../../hooks/useToggleUserSkill";
import { useUserFromToken } from "../../page/profile/useUserFromToken";
import { useUserSelectedSkills } from "../../hooks/useUserSelectedSkills";

export default function CardHabilities() {
  const user = useUserFromToken();

  const { data: allHabilities, isLoading, isError } = useHabilities();
  const { data: selectedFromApi, refetch } = useUserSelectedSkills(
    user?.userId ?? 0
  );
  const { addSkill, removeSkill } = useToggleUserSkill();
  const [selected, setSelected] = useState<number[]>([]);

  useEffect(() => {
    if (selectedFromApi) {
      setSelected(selectedFromApi);
    }
  }, [selectedFromApi]);

  if (!user) return <div>No autorizado</div>;
  if (isLoading) return <div>Cargando habilidades...</div>;
  if (isError) return <div>Error al cargar habilidades</div>;

  const toggleHability = (skillId: number) => {
    const isSelected = selected.includes(skillId);

    if (isSelected) {
      removeSkill.mutate(
        { candidateId: user.userId, skillId },
        {
          onSuccess: () => {
            refetch();
          },
        }
      );
    } else {
      addSkill.mutate(
        { candidateId: user.userId, skillId },
        {
          onSuccess: () => {
            refetch();
          },
        }
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl p-5 w-[300px] shadow-md border border-gray-200">
      <h3 className="text-center text-xl font-semibold text-gray-800 mb-3">
        Habilidades
      </h3>
      <div className="flex flex-wrap gap-2 justify-center">
        {allHabilities?.map((hab) => {
          const isActive = selected.includes(hab.habilityId);

          return (
            <button
              key={hab.habilityId}
              onClick={() => toggleHability(hab.habilityId)}
              className={`px-3 py-1 rounded-full text-sm font-medium border transition-all duration-200
                ${
                  isActive
                    ? "bg-gradient-to-r from-orange-500 to-pink-600 text-white border-transparent shadow"
                    : "bg-white text-gray-800 border-gray-400 hover:border-orange-400 hover:text-orange-500"
                }`}
            >
              {hab.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
