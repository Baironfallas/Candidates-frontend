import { useMutation } from "@tanstack/react-query";
import { userHabilityService } from "../services/userHabilityService";
import type { UserSkillRequest } from "../types/UserSkill";

export function useToggleUserSkill() {
  const addSkill = useMutation({
    mutationFn: (data: UserSkillRequest) => userHabilityService.add(data),
  });

  const removeSkill = useMutation({
    mutationFn: ({ candidateId, skillId }: UserSkillRequest) =>
      userHabilityService.remove(candidateId, skillId),
  });

  return { addSkill, removeSkill };
}
