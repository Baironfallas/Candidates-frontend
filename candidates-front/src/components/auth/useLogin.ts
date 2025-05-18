import { useMutation } from "@tanstack/react-query";
import { authService } from "../../services/authService";
import type { LoginResponse, loginUser } from "../../types/auth";


export const useLogin = () => {
  return useMutation<LoginResponse, Error, loginUser>({
    mutationFn: (data) => authService.login(data),
  });
};
