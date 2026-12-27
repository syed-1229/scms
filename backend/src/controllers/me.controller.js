import asyncHandler from "../utils/asyncHandler.js";

import ROLES from "../constants/roles.js";
import ApiError from "../utils/ApiError.js";
import { requireFaculty, requireStudent } from "../helpers/currentProfile.js";

import studentPortal from "../services/student-portal/studentPortal.service.js";
import renderStudentReport from "../services/student-portal/studentReport.pdf.js";
import {
  requestPayment,
  confirmUpiPayment,
  cancelPayment,
} from "../services/student-fee/studentFee.payment.js";

/*
|--------------------------------------------------------------------------
| My Profile (student or faculty record linked to the login)
|--------------------------------------------------------------------------
*/

const getProfile = asyncHandler(async (req, res) => {
  let data;

  if (req.user.role === ROLES.STUDENT) {
    data = await studentPortal.getProfile(await requireStudent(req.user));
  } else if (req.user.role === ROLES.FACULTY) {
    const faculty = await requireFaculty(req.user);
    await faculty.populate("department", "departmentCode departmentName");
    data = { ...faculty.toObject(), id: faculty._id };
  } else {
    throw new ApiError(404, "Admins do not have a student or faculty profile.");
  }

  res.status(200).json({ success: true, data });
});

/*
|--------------------------------------------------------------------------
| Student Views
|--------------------------------------------------------------------------
*/

const studentView = (loader) =>
  asyncHandler(async (req, res) => {
    const student = await requireStudent(req.user);
    const data = await loader(student);

    res.status(200).json({ success: true, data });
  });

const getAttendance = studentView(studentPortal.getAttendance);
const getResults = studentView(studentPortal.getResults);
const getFees = studentView(studentPortal.getFees);
const getReport = studentView(studentPortal.getReport);

/*
|--------------------------------------------------------------------------
| Report PDF Download
|--------------------------------------------------------------------------
*/

const downloadReport = asyncHandler(async (req, res) => {
  const student = await requireStudent(req.user);
  const report = await studentPortal.getReport(student);

  const fileName = `report-${student.studentId}-${new Date()
    .toISOString()
    .slice(0, 10)}.pdf`;

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${fileName}"`);

  renderStudentReport(report).pipe(res);
});

/*
|--------------------------------------------------------------------------
| Fee Payments
|--------------------------------------------------------------------------
*/

const createPayment = asyncHandler(async (req, res) => {
  const student = await requireStudent(req.user);
  const data = await requestPayment(student, req.params.feeId, req.body, req.user);

  res.status(201).json({
    success: true,
    message:
      data.payment.paymentMode === "UPI"
        ? "UPI payment started. Complete it in your UPI app, then submit the transaction ID."
        : "Cash payment request created. Pay at the accounts office to complete it.",
    data,
  });
});

const confirmPayment = asyncHandler(async (req, res) => {
  const student = await requireStudent(req.user);
  const data = await confirmUpiPayment(
    student,
    req.params.feeId,
    req.params.paymentId,
    req.body
  );

  res.status(200).json({
    success: true,
    message: "Transaction ID submitted. The accounts office will verify your payment.",
    data,
  });
});

const cancelMyPayment = asyncHandler(async (req, res) => {
  const student = await requireStudent(req.user);
  const data = await cancelPayment(student, req.params.feeId, req.params.paymentId);

  res.status(200).json({ success: true, message: "Payment request cancelled.", data });
});

export default {
  getProfile,
  getAttendance,
  getResults,
  getFees,
  getReport,
  downloadReport,
  createPayment,
  confirmPayment,
  cancelMyPayment,
};
