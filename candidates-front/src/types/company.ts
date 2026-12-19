export type Company = {
  companyId: number;
  name: string;
  website: string;
  email: string;
};

export type CreateCompanyRequest = Omit<Company, "companyId">;

export type CreateJobOfferRequest = {
  companyId: number;
  position: string;
  description: string;
  skillIds: number[];
};
