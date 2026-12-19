import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { getErrorMessage } from "../api/apiConfig";
import { userSkillService } from "../services/userSkillService";

export function useToggleUserSkill() {
  const queryClient = useQueryClient();

  const options = {
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-skills"] });
      queryClient.invalidateQueries({ queryKey: ["jobOffers", "matching"] });
    },
    onError: (error: unknown) => {
      toast.error(getErrorMessage(error, "No se pudo actualizar la habilidad."));
    },
  };

  const addSkill = useMutation({ mutationFn: userSkillService.add, ...options });
  const removeSkill = useMutation({ mutationFn: userSkillService.remove, ...options });

  return { addSkill, removeSkill };
}
