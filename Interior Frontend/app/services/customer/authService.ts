import API from "@/lib/api";

// ─── Admin/User Auth Service ────────────────────────────────────────────────────

// @desc   Login as admin // @route  POST /api/auth/login
export const loginUser = async (email: string, password: string) => {
  return await API.post("/auth/login", { email, password });
};

// @desc   Get the currently logged-in user's profile // @route  GET /api/auth/me
export const getCurrentUser = async () => {
  return await API.get("/auth/me");
};
