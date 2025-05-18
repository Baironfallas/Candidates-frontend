
import api from "../api/apiConfig";
import type { loginUser, RegisterResponse, RegisterUser } from "../types/auth";

export const authService = {
  login: async (data: loginUser) => {
    try {
      const response = await api.post("/Auth/login", data);
      console.log("RESPUESTA DEL LOGIN", response.data);

      const token = response.data.token;

      if (token) {
        console.log("GUARDANDO TOKEN:", token);
        localStorage.setItem("token", token);
      } else {
        console.warn("No se encontró el token en la respuesta");
      }

      return response.data;
    } catch (error) {
      console.error("Error al hacer login:", error);
      throw new Error("Error al iniciar sesión");
    }
  },
};

export const register = async (data: RegisterUser): Promise<RegisterResponse> => {
  const response = await api.post("/User/Add", data); 
  return response.data;
};
