const PAYMENT_STATUS = {
  // UPI intent generated, student has not confirmed the transfer yet
  INITIATED: "INITIATED",
  // Cash to be paid at the office, or UPI UTR submitted — admin must verify
  PENDING_VERIFICATION: "PENDING_VERIFICATION",
  SUCCESS: "SUCCESS",
  REJECTED: "REJECTED",
  CANCELLED: "CANCELLED",
};

export default PAYMENT_STATUS;
