import axios from "axios";

export const TOKEN_KEY = "scms_token";

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5001/api/v1";

const client = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401 && localStorage.getItem(TOKEN_KEY)) {
      localStorage.removeItem(TOKEN_KEY);

      if (!window.location.pathname.startsWith("/login")) {
        window.location.assign("/login");
      }
    }

    return Promise.reject(normalizeError(error));
  }
);

function normalizeError(error) {
  const payload = error.response?.data;
  const fieldErrors = {};

  if (Array.isArray(payload?.errors)) {
    payload.errors.forEach((item) => {
      const field = item.path || item.param;

      if (field && !fieldErrors[field]) {
        fieldErrors[field] = item.msg || item.message || "Invalid value.";
      }
    });
  }

  return {
    status: error.response?.status,
    message: payload?.message || error.message || "Something went wrong.",
    fieldErrors,
  };
}

export default client;
