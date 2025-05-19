import { useQuery } from "@tanstack/react-query";
import { userHabilityService } from "../services/userHabilityService";

export function useUserSelectedSkills(userId: number) {
  return useQuery<number[]>({
    queryKey: ["user-skills", userId],
    queryFn: () => userHabilityService.getSelected(userId),
    enabled: !!userId, // evita errores si userId es null
  });
}
