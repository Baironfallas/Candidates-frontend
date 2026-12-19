import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useLanguage } from "../i18n/LanguageContext";
import { userSkillService } from "../services/userSkillService";

export function useToggleUserSkill() {
  const queryClient = useQueryClient();
  const { t, apiError } = useLanguage();

  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-skills"] });
      queryClient.invalidateQueries({ queryKey: ["jobOffers", "matching"] });
    },
    onError: (error: unknown) => {
      toast.error(apiError(error, t.skillUpdateError));
    },
  };

  const addSkill = useMutation({ mutationFn: userSkillService.add, ...options });
  const removeSkill = useMutation({ mutationFn: userSkillService.remove, ...options });

  return { addSkill, removeSkill };
}
