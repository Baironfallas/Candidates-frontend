import api from "../api/apiConfig";
import type { UserSkillRequest } from "../types/UserSkill";

export const userHabilityService = {
  add: async (payload: UserSkillRequest) => {
    console.log("Payload a enviar:", payload);
    return await api.post("/UserSkills", payload);
  },

  remove: async (userId: number, skillId: number) => {
    return await api.delete(`/UserSkills/${userId}/skill/${skillId}`);
  },

  getSelected: async (userId: number): Promise<number[]> => {
    const response = await api.get<{ skillId: number; name: string }[]>(
      `/UserSkills/${userId}/skills`
    );
    return response.data.map((skill) => skill.skillId); // ✅ Extraemos solo los IDs
  },
};
