import client from "./client";

export const authApi = {
  register: (payload) =>
    client.post("/auth/register", payload).then((res) => res.data.data),

  login: (payload) =>
    client.post("/auth/login", payload).then((res) => res.data.data),

  logout: () => client.post("/auth/logout").then((res) => res.data),

  profile: () => client.get("/auth/profile").then((res) => res.data.data),

  changePassword: (payload) =>
    client.put("/auth/change-password", payload).then((res) => res.data),

  forgotPassword: (payload) =>
    client.post("/auth/forgot-password", payload).then((res) => res.data),

  resetPassword: (payload) =>
    client.post("/auth/reset-password", payload).then((res) => res.data),
};

export default authApi;
