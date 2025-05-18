import { useQuery } from "@tanstack/react-query";
import { habilityService } from "../services/habilityService";
import type { hability } from "../types/hability";


export function useHabilities() {
  return useQuery<hability[]>({
    queryKey: ["habilities"],
    queryFn: habilityService.getAll,
  });
}
