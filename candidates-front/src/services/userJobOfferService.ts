import api from "../api/apiConfig";
import type { JobOffer } from "../types/jobOffer";

export const userJobOfferService = {
  getMyApplications: async (): Promise<JobOffer[]> => {
    const response = await api.get<JobOffer[]>("/UserJobOffers");
    return response.data;
  },

  getMatching: async (): Promise<JobOffer[]> => {
    const response = await api.get<JobOffer[]>("/UserJobOffers/matching-skills");
    return response.data;
  },

  apply: async (jobOfferId: number) => {
    await api.post(`/UserJobOffers/${jobOfferId}`);
  },

  withdraw: async (jobOfferId: number) => {
    await api.delete(`/UserJobOffers/${jobOfferId}`);
  },
};
