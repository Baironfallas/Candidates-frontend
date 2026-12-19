import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "../api/apiConfig";
import { userJobOfferService } from "../services/userJobOfferService";

export function useMatchingJobOffers() {
  return useQuery({
    queryKey: ["jobOffers", "matching"],
    queryFn: userJobOfferService.getMatching,
  });
}

export function useMyApplications() {
  return useQuery({
    queryKey: ["applications"],
    queryFn: userJobOfferService.getMyApplications,
  });
}

export function useApply() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userJobOfferService.apply,
    onSuccess: () => {
      toast.success("¡Te has postulado con éxito!");
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "Ocurrió un error al postularte."));
    },
  });
}

export function useWithdraw() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userJobOfferService.withdraw,
    onSuccess: () => {
      toast.success("Postulación retirada.");
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (error) => {
      toast.error(getErrorMessage(error, "No se pudo retirar la postulación."));
    },
  });
}
