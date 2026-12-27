import crypto from "crypto";

import StudentFee from "../../models/StudentFee.js";

import PAYMENT_STATUS from "../../constants/paymentStatus.js";
import { upiConfig } from "../../config/college.js";
import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";

import { computeFeeTotals, isOpenRequest } from "./studentFee.amounts.js";

/*
|--------------------------------------------------------------------------
| Payment Flow
|--------------------------------------------------------------------------
| No payment gateway is integrated. Student payments are recorded as
| requests and only count towards the fee once the admin office verifies
| them:
|
|   CASH : request ──► PENDING_VERIFICATION ──(admin)──► SUCCESS / REJECTED
|   UPI  : request ──► INITIATED (upi:// intent) ──(student submits UTR)──►
|          PENDING_VERIFICATION ──(admin)──► SUCCESS / REJECTED
|
| To plug in a real gateway (Razorpay, Cashfree, PhonePe PG…), create the
| gateway order in `requestPayment` and move the payment to SUCCESS from a
| signature-verified webhook instead of the admin verification step.
*/

const STUDENT_PAYMENT_MODES = ["CASH", "UPI"];

const UTR_PATTERN = /^[A-Za-z0-9]{8,30}$/;

const roundMoney = (value) => Math.round(Number(value) * 100) / 100;

const generateReference = () =>
  `SCMS${Date.now().toString(36).toUpperCase()}${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

const isUpiEnabled = () => Boolean(upiConfig.vpa);

const getPaymentOptions = () => ({
  cash: { enabled: true },
  upi: {
    enabled: isUpiEnabled(),
    vpa: upiConfig.vpa,
    payeeName: upiConfig.payeeName,
  },
});

const buildUpiIntent = ({ amount, reference, note }) => {
  const params = new URLSearchParams({
    pa: upiConfig.vpa,
    pn: upiConfig.payeeName,
    am: amount.toFixed(2),
    cu: "INR",
    tr: reference,
    tn: note,
  });

  return `upi://pay?${params.toString()}`;
};

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

const findStudentFee = async (feeId, studentId) => {
  validateObjectId(feeId, "Student fee");

  const filter = { _id: feeId };

  if (studentId) {
    filter.student = studentId;
  }

  const studentFee = await StudentFee.findOne(filter);

  if (!studentFee) {
    throw new ApiError(404, "Student fee not found.");
  }

  return studentFee;
};

const findPayment = (studentFee, paymentId) => {
  validateObjectId(paymentId, "Payment");

  const payment = studentFee.payments.id(paymentId);

  if (!payment) {
    throw new ApiError(404, "Payment not found.");
  }

  return payment;
};

const recalculate = (studentFee) => {
  Object.assign(
    studentFee,
    computeFeeTotals(studentFee.totalAmount, studentFee.payments)
  );
};

const openRequestTotal = (studentFee) =>
  studentFee.payments
    .filter(isOpenRequest)
    .reduce((sum, payment) => sum + payment.amount, 0);

const paymentResponse = (studentFee, payment, extra = {}) => ({
  studentFee: {
    id: studentFee._id,
    totalAmount: studentFee.totalAmount,
    paidAmount: studentFee.paidAmount,
    pendingAmount: studentFee.pendingAmount,
    status: studentFee.status,
  },
  payment: payment.toObject(),
  ...extra,
});

/*
|--------------------------------------------------------------------------
| Student: Request Payment
|--------------------------------------------------------------------------
*/

const requestPayment = async (student, feeId, data, authUser) => {
  const paymentMode = String(data.paymentMode || "").toUpperCase();

  if (!STUDENT_PAYMENT_MODES.includes(paymentMode)) {
    throw new ApiError(400, "Payment mode must be CASH or UPI.");
  }

  if (paymentMode === "UPI" && !isUpiEnabled()) {
    throw new ApiError(
      503,
      "UPI payments are not configured yet. Please pay in cash at the office."
    );
  }

  const amount = roundMoney(data.amount);

  if (!Number.isFinite(amount) || amount <= 0) {
    throw new ApiError(400, "Please enter a valid amount.");
  }

  const studentFee = await findStudentFee(feeId, student._id);

  const payable = roundMoney(studentFee.pendingAmount - openRequestTotal(studentFee));

  if (payable <= 0) {
    throw new ApiError(
      400,
      studentFee.status === "PAID"
        ? "This fee is already fully paid."
        : "You already have payment requests covering the pending amount."
    );
  }

  if (amount > payable) {
    throw new ApiError(400, `Amount cannot exceed the payable balance of ₹${payable}.`);
  }

  const reference = generateReference();

  studentFee.payments.push({
    amount,
    paymentDate: Date.now(),
    paymentMode,
    status:
      paymentMode === "UPI"
        ? PAYMENT_STATUS.INITIATED
        : PAYMENT_STATUS.PENDING_VERIFICATION,
    reference,
    remarks: String(data.remarks || "").slice(0, 300),
    requestedBy: authUser.id,
  });

  await studentFee.save();

  const payment = studentFee.payments[studentFee.payments.length - 1];

  const extra = {};

  if (paymentMode === "UPI") {
    extra.upi = {
      intentUrl: buildUpiIntent({
        amount,
        reference,
        note: `Fee ${student.studentId}`,
      }),
      vpa: upiConfig.vpa,
      payeeName: upiConfig.payeeName,
      amount,
      reference,
    };
  }

  return paymentResponse(studentFee, payment, extra);
};

/*
|--------------------------------------------------------------------------
| Student: Submit UPI Transaction Reference (UTR)
|--------------------------------------------------------------------------
*/

const confirmUpiPayment = async (student, feeId, paymentId, data) => {
  const transactionId = String(data.transactionId || "").trim();

  if (!UTR_PATTERN.test(transactionId)) {
    throw new ApiError(
      400,
      "Enter the UPI transaction ID / UTR shown in your UPI app (8–30 letters or digits)."
    );
  }

  const studentFee = await findStudentFee(feeId, student._id);
  const payment = findPayment(studentFee, paymentId);

  if (payment.paymentMode !== "UPI" || payment.status !== PAYMENT_STATUS.INITIATED) {
    throw new ApiError(400, "This payment is not awaiting a UPI confirmation.");
  }

  const duplicate = await StudentFee.exists({
    payments: {
      $elemMatch: {
        transactionId,
        status: { $ne: PAYMENT_STATUS.REJECTED },
      },
    },
  });

  if (duplicate) {
    throw new ApiError(409, "This transaction ID has already been submitted.");
  }

  payment.transactionId = transactionId;
  payment.status = PAYMENT_STATUS.PENDING_VERIFICATION;

  await studentFee.save();

  return paymentResponse(studentFee, payment);
};

/*
|--------------------------------------------------------------------------
| Student: Cancel Open Request
|--------------------------------------------------------------------------
*/

const cancelPayment = async (student, feeId, paymentId) => {
  const studentFee = await findStudentFee(feeId, student._id);
  const payment = findPayment(studentFee, paymentId);

  if (!isOpenRequest(payment)) {
    throw new ApiError(400, "Only open payment requests can be cancelled.");
  }

  payment.status = PAYMENT_STATUS.CANCELLED;

  await studentFee.save();

  return paymentResponse(studentFee, payment);
};

/*
|--------------------------------------------------------------------------
| Admin: Approve / Reject
|--------------------------------------------------------------------------
*/

const verifyPayment = async (feeId, paymentId, data, authUser) => {
  const action = String(data.action || "").toLowerCase();

  if (!["approve", "reject"].includes(action)) {
    throw new ApiError(400, "Action must be approve or reject.");
  }

  const studentFee = await findStudentFee(feeId);
  const payment = findPayment(studentFee, paymentId);

  if (!isOpenRequest(payment)) {
    throw new ApiError(400, "This payment is not awaiting verification.");
  }

  if (action === "approve") {
    if (payment.amount > studentFee.pendingAmount) {
      throw new ApiError(
        400,
        "Approving this payment would exceed the pending amount."
      );
    }

    payment.status = PAYMENT_STATUS.SUCCESS;
    payment.paymentDate = Date.now();
  } else {
    payment.status = PAYMENT_STATUS.REJECTED;
  }

  if (data.remarks) {
    payment.remarks = String(data.remarks).slice(0, 300);
  }

  payment.verifiedBy = authUser.id;
  payment.verifiedAt = Date.now();

  recalculate(studentFee);

  await studentFee.save();

  return paymentResponse(studentFee, payment);
};

export {
  getPaymentOptions,
  requestPayment,
  confirmUpiPayment,
  cancelPayment,
  verifyPayment,
};
