import API from "@/lib/api";

// Get all leads (admin only) // @route  GET /api/admin/leads
export const getAllLeads = async () => {
  return await API.get("/admin/leads");
};

// Update status of a lead (Pending / Reviewed / Approved) // @route  PUT /api/admin/leads/:id/status
export const updateLeadStatus = async (
  id: number | string,
  status: string
) => {
  return await API.put(`/admin/leads/${id}/status`, { status });
};

// Permanently delete a lead // @route  DELETE /api/admin/leads/:id
export const deleteLead = async (id: number | string) => {
  return await API.delete(`/admin/leads/${id}`);
};
