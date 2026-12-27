import client from "./client";

const data = (res) => res.data.data;

// Self-service endpoints — always scoped to the logged-in user on the server
export const meApi = {
  profile: () => client.get("/me/profile").then(data),
  attendance: () => client.get("/me/attendance").then(data),
  results: () => client.get("/me/results").then(data),
  fees: () => client.get("/me/fees").then(data),
  report: () => client.get("/me/report").then(data),

  downloadReportPdf: async () => {
    const res = await client.get("/me/report/pdf", { responseType: "blob" });
    const disposition = res.headers["content-disposition"] || "";
    const match = disposition.match(/filename="?([^"]+)"?/);
    return { blob: res.data, fileName: match?.[1] || "student-report.pdf" };
  },

  requestPayment: (feeId, payload) =>
    client.post(`/me/fees/${feeId}/payments`, payload).then(data),

  confirmPayment: (feeId, paymentId, transactionId) =>
    client
      .post(`/me/fees/${feeId}/payments/${paymentId}/confirm`, { transactionId })
      .then(data),

  cancelPayment: (feeId, paymentId) =>
    client.post(`/me/fees/${feeId}/payments/${paymentId}/cancel`).then(data),
};

export default meApi;
