import api, { getErrorMessage } from "../api/apiConfig";
import type { LoginRequest, LoginResponse, RegisterRequest, UserResponse } from "../types/auth";

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    try {
      const response = await api.post<LoginResponse>("/Auth/login", data);
      localStorage.setItem("token", response.data.token);
      return response.data;
    } catch (error) {
      throw new Error(getErrorMessage(error, "No se pudo iniciar sesión"));
    }
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  register: async (data: RegisterRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>("/Users", data);
    return response.data;
  },
};
