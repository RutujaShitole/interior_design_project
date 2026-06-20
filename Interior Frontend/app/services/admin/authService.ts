import API from "@/lib/api";

// ─── Admin Auth Service ───────────────────────────────────────────────────────

// @desc   Login as admin // @route  POST /api/auth/login
export const loginAdmin = async (email: string, password: string) => {
  return await API.post("/auth/login", { email, password });
};

// @desc   Get current logged-in user (used to verify admin session on dashboard) // @route  GET /api/auth/me
export const getCurrentUser = async () => {
  return await API.get("/auth/me");
};
