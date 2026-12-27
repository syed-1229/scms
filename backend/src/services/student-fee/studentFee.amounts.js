import PAYMENT_STATUS from "../../constants/paymentStatus.js";

/*
|--------------------------------------------------------------------------
| Fee Totals
|--------------------------------------------------------------------------
| Only verified (SUCCESS) payments count as paid. Older payment entries
| created before payment statuses existed have no status and count as paid.
*/

const isSettled = (payment) =>
  (payment.status || PAYMENT_STATUS.SUCCESS) === PAYMENT_STATUS.SUCCESS;

const isOpenRequest = (payment) =>
  payment.status === PAYMENT_STATUS.INITIATED ||
  payment.status === PAYMENT_STATUS.PENDING_VERIFICATION;

const computeFeeTotals = (totalAmount, payments = []) => {
  const paidAmount = payments
    .filter(isSettled)
    .reduce((sum, payment) => sum + payment.amount, 0);

  const pendingAmount = Math.max(totalAmount - paidAmount, 0);

  let status = "PENDING";

  if (paidAmount > 0 && paidAmount < totalAmount) {
    status = "PARTIAL";
  }

  if (paidAmount >= totalAmount) {
    status = "PAID";
  }

  return { paidAmount, pendingAmount, status };
};

export { computeFeeTotals, isSettled, isOpenRequest };
