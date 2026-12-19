import api from "../api/apiConfig";
import type { Skill } from "../types/skill";

export const skillService = {
  getAll: async (): Promise<Skill[]> => {
    const response = await api.get<Skill[]>("/Skills");
    return response.data;
  },
};
