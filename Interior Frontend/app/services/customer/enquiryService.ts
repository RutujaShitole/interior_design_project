import API from "@/lib/api";

// ─── Customer Enquiry Service ─────────────────────────────────────────────────

// @desc   Submit a new contact enquiry from the Contact page // @route  POST /api/customer/enquiries
export const submitEnquiry = async (
  name: string,
  email: string,
  phone: string,
  projectType: string,
  message: string
) => {
  return await API.post("/customer/enquiries", {
    name,
    email,
    phone,
    projectType,
    message,
  });
};
