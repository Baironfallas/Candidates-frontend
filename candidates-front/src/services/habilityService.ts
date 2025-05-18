import api from "../api/apiConfig";
import type { hability } from "../types/hability";


export const habilityService = {
  // Obtener todas las habilidades
  getAll: async (): Promise<hability[]> => {
    const response = await api.get("/Hability");
    return response.data;
  }
}