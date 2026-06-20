import axios from "axios";

// ─── Axios Instance ───────────────────────────────────────────────────────────
const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Automatically attaches the JWT token from localStorage to every request
API.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("elarc_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Extracts .data from every success response so services get clean data
// Extracts the error message from failed responses for consistent error handling
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

const apiWrapper = {
  get: async <T = any>(url: string, config?: any): Promise<T> => {
    return API.get(url, config);
  },
  post: async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
    return API.post(url, data, config);
  },
  put: async <T = any>(url: string, data?: any, config?: any): Promise<T> => {
    return API.put(url, data, config);
  },
  delete: async <T = any>(url: string, config?: any): Promise<T> => {
    return API.delete(url, config);
  },
};

export default apiWrapper;

