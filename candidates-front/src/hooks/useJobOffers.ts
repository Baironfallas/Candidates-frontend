// src/hooks/useMatchingJobOffers.ts
import { useQuery } from "@tanstack/react-query";
import { jobOfferService } from "../services/jobOfferService";

export function useMatchingJobOffers(userId: number) {
  return useQuery({
    queryKey: ["jobOffers", "matching", userId],
    queryFn: () => jobOfferService.getMatchingByUser(userId),
    enabled: !!userId, // solo corre si hay userId
  });
}
