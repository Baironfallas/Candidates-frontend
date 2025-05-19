// src/services/userJobOfferService.ts
import api from "../api/apiConfig";
import type { UserJobOffer } from "../types/UserJobOffer";


export const userJobOfferService = {
  getByUser: async (userId: number): Promise<UserJobOffer[]> => {
    const response = await api.get(`/UserJobOffer/${userId}`);
    return response.data;
  },
};
