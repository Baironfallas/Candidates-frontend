import { useQuery } from "@tanstack/react-query";
import { skillService } from "../services/skillService";
import { userSkillService } from "../services/userSkillService";

export function useSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: skillService.getAll,
  });
}

export function useMySkills() {
  return useQuery({
    queryKey: ["my-skills"],
    queryFn: userSkillService.getMine,
  });
}
