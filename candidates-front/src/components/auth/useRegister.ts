import { useMutation } from "@tanstack/react-query";
import type { RegisterUser } from "../../types/auth";
import { register } from "../../services/authService";


export const useRegister = () => {
  return useMutation({
    mutationFn: (data: RegisterUser) => register(data),
  });
};
