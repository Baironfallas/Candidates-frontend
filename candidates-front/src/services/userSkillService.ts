import api from "../api/apiConfig";
import type { Skill } from "../types/skill";

export const userSkillService = {
  getMine: async (): Promise<number[]> => {
    const response = await api.get<Skill[]>("/UserSkills");
    return response.data.map((skill) => skill.skillId);
  },

  add: async (skillId: number) => {
    await api.post("/UserSkills", { skillId });
  },

  remove: async (skillId: number) => {
    await api.delete(`/UserSkills/${skillId}`);
  },
};
