import PAYMENT_STATUS from "../../constants/paymentStatus.js";

/*
|--------------------------------------------------------------------------
| Admin-Recorded Payment
|--------------------------------------------------------------------------
| Payments entered by the admin office are received money, so they are
| stored as SUCCESS. Only whitelisted fields are accepted.
*/

const toAdminPayment = (payment) => ({
  amount: Number(payment.amount),
  paymentDate: payment.paymentDate || Date.now(),
  paymentMode: payment.paymentMode || "CASH",
  transactionId: payment.transactionId || "",
  remarks: payment.remarks || "",
  status: PAYMENT_STATUS.SUCCESS,
});

export default toAdminPayment;
