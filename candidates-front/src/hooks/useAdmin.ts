import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext";
import { adminService } from "../services/adminService";

export function useCompanies() {
  return useQuery({
    queryKey: ["companies"],
    queryFn: adminService.getCompanies,
  });
}

export function useAllJobOffers() {
  return useQuery({
    queryKey: ["jobOffers", "all"],
    queryFn: adminService.getJobOffers,
  });
}

export function useCreateCompany() {
  const queryClient = useQueryClient();
  const { t, apiError } = useLanguage();

  return useMutation({
    mutationFn: adminService.createCompany,
    onSuccess: () => {
      toast.success(t.companyCreated);
      queryClient.invalidateQueries({ queryKey: ["companies"] });
    },
    onError: (error) => {
      toast.error(apiError(error, t.companyError));
    },
  });
}

export function useCreateJobOffer() {
  const queryClient = useQueryClient();
  const { t, apiError } = useLanguage();

  return useMutation({
    mutationFn: adminService.createJobOffer,
    onSuccess: () => {
      toast.success(t.jobOfferCreated);
      queryClient.invalidateQueries({ queryKey: ["jobOffers"] });
    },
    onError: (error) => {
      toast.error(apiError(error, t.jobOfferError));
    },
  });
}
