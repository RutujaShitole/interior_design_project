import API from "@/lib/api";

export interface LeadSubmission {
  name: string;
  email: string;
  phone: string;
  city: string;
  designType: string;
  configuration: string;
  scope: string;
  budget: string;
  possessionMonth: string;
  possessionYear: string;
}

// Submit a new lead (Get Free Quote)
// @route  POST /api/customer/leads
export const submitLead = async (leadData: LeadSubmission) => {
  return await API.post("/customer/leads", leadData);
};
