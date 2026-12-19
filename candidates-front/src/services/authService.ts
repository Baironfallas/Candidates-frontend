import api from "../api/apiConfig";
import type { LoginRequest, LoginResponse, RegisterRequest, UserResponse } from "../types/auth";

export const authService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>("/Auth/login", data);
    localStorage.setItem("token", response.data.token);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  register: async (data: RegisterRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>("/Users", data);
    return response.data;
  },
};
