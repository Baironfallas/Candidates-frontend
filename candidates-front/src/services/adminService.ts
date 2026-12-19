import api from "../api/apiConfig";
import type { Company, CreateCompanyRequest, CreateJobOfferRequest } from "../types/company";
import type { JobOffer } from "../types/jobOffer";

export const adminService = {
  getCompanies: async (): Promise<Company[]> => {
    const response = await api.get<Company[]>("/Companies");
    return response.data;
  },

  createCompany: async (data: CreateCompanyRequest): Promise<Company> => {
    const response = await api.post<Company>("/Companies", data);
    return response.data;
  },

  getJobOffers: async (): Promise<JobOffer[]> => {
    const response = await api.get<JobOffer[]>("/JobOffers");
    return response.data;
  },

  createJobOffer: async (data: CreateJobOfferRequest): Promise<JobOffer> => {
    const response = await api.post<JobOffer>("/JobOffers", data);
    return response.data;
  },
};
