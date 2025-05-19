// src/hooks/useUserJobOffers.ts
import { useQuery } from "@tanstack/react-query";
import { userJobOfferService } from "../services/userJobOfferService";

export function useUserJobOffers(userId: number) {
  return useQuery({
    queryKey: ["userJobOffers", userId],
    queryFn: () => userJobOfferService.getByUser(userId),
    enabled: !!userId,
  });
}
