// src/hooks/usePostulate.ts
import { useMutation } from "@tanstack/react-query";

import { toast } from "react-toastify";
import { userJobOfferService } from "../services/jobOfferService";

export function usePostulate() {
  return useMutation({
    mutationFn: ({ userId, jobOfferId }: { userId: number; jobOfferId: number }) =>
      userJobOfferService.postulate(userId, jobOfferId),

    onSuccess: () => {
      toast.success("¡Te has postulado con éxito!");
    },

    onError: () => {
      toast.error("Ocurrió un error al postularte.");
    },
  });
}
