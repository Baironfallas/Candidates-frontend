// src/services/jobOfferService.ts
import api from "../api/apiConfig";
import type { JobOffer } from "../types/jobOffer";

export const jobOfferService = {
  getMatchingByUser: async (userId: number): Promise<JobOffer[]> => {
    const response = await api.get(`/UserJobOffer/matching-any-skill/${userId}`);
    return response.data;
  },
};

export const userJobOfferService = {
  postulate: async (userId: number, jobOfferId: number) => {
    return await api.post(`/UserJobOffer/postulate?userId=${userId}&jobOfferId=${jobOfferId}`);
  },
};