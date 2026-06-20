import API from "@/lib/api";

// ─── Admin Enquiry Service ────────────────────────────────────────────────────

// @desc   Get all enquiries (admin only) // @route  GET /api/admin/enquiries
export const getAllEnquiries = async () => {
  return await API.get("/admin/enquiries");
};

// @desc   Update status of an enquiry (Pending / Reviewed / Approved) // @route  PUT /api/admin/enquiries/:id/status
export const updateEnquiryStatus = async (
  id: number | string,
  status: string
) => {
  return await API.put(`/admin/enquiries/${id}/status`, { status });
};

// @desc   Permanently delete an enquiry // @route  DELETE /api/admin/enquiries/:id
export const deleteEnquiry = async (id: number | string) => {
  return await API.delete(`/admin/enquiries/${id}`);
};
