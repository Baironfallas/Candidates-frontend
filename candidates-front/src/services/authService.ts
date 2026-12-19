import { jwtDecode } from "jwt-decode";
import api from "../api/apiConfig";
import type { LoginRequest, LoginResponse, RegisterRequest, UserResponse } from "../types/auth";

type DecodedToken = {
  name: string;
  surname: string;
  email: string;
  role: string;
  exp?: number;
};

export type CurrentUser = {
  name: string;
  surname: string;
  email: string;
  isAdmin: boolean;
};

// Reads the user from the stored JWT. Returns null when there is no token or it has expired.
// The token is only decoded here; the API is the one that verifies its signature.
export function getCurrentUser(): CurrentUser | null {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode<DecodedToken>(token);
    if (decoded.exp && decoded.exp * 1000 < Date.now()) return null;

    return {
      name: decoded.name,
      surname: decoded.surname,
      email: decoded.email,
      isAdmin: decoded.role === "Admin",
    };
  } catch {
    return null;
  }
}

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
