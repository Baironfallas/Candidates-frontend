import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext";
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
  const { t, apiError } = useLanguage();

  return useMutation({
    mutationFn: userJobOfferService.apply,
    onSuccess: () => {
      toast.success(t.applySuccess);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (error) => {
      toast.error(apiError(error, t.applyError));
    },
  });
}

export function useWithdraw() {
  const queryClient = useQueryClient();
  const { t, apiError } = useLanguage();

  return useMutation({
    mutationFn: userJobOfferService.withdraw,
    onSuccess: () => {
      toast.success(t.withdrawSuccess);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },
    onError: (error) => {
      toast.error(apiError(error, t.withdrawError));
    },
  });
}
