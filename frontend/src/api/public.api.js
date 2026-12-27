import client from "./client";

const data = (res) => res.data.data;

// Endpoints that work without logging in
export const publicApi = {
  info: () => client.get("/public/info").then(data),
  chatbotSuggestions: () => client.get("/public/chatbot").then(data),
  chatbot: (message) => client.post("/public/chatbot", { message }).then(data),
};

export default publicApi;
