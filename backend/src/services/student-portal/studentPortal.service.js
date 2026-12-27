import AttendanceRecord from "../../models/AttendanceRecord.js";
import ExamResult from "../../models/ExamResult.js";
import StudentFee from "../../models/StudentFee.js";
import Student from "../../models/Student.js";

import ATTENDANCE_STATUS from "../../constants/attendanceStatus.js";
import { isOpenRequest } from "../student-fee/studentFee.amounts.js";
import { getPaymentOptions } from "../student-fee/studentFee.payment.js";

/*
|--------------------------------------------------------------------------
| Student Portal
|--------------------------------------------------------------------------
| Read-only views of the logged-in student's own data. Every query is
| scoped by the student's _id, resolved server-side from the token.
*/

const percent = (part, whole) =>
  whole > 0 ? Math.round((part / whole) * 1000) / 10 : null;

// LATE still counts as attended
const isAttended = (status) =>
  status === ATTENDANCE_STATUS.PRESENT || status === ATTENDANCE_STATUS.LATE;

/*
|--------------------------------------------------------------------------
| Profile
|--------------------------------------------------------------------------
*/

const getProfile = async (student) =>
  Student.findById(student._id)
    .populate("department", "departmentCode departmentName")
    .populate("course", "courseCode courseName")
    .lean()
    .then((data) => ({ ...data, id: data._id }));

/*
|--------------------------------------------------------------------------
| Attendance Summary & Analytics
|--------------------------------------------------------------------------
*/

const getAttendance = async (student) => {
  const records = await AttendanceRecord.find({ student: student._id })
    .populate({
      path: "attendance",
      select: "attendanceDate semester subject faculty",
      populate: [
        { path: "subject", select: "subjectCode subjectName" },
        { path: "faculty", select: "firstName lastName" },
      ],
    })
    .lean();

  const valid = records
    .filter((record) => record.attendance)
    .sort(
      (a, b) =>
        new Date(b.attendance.attendanceDate) - new Date(a.attendance.attendanceDate)
    );

  const counts = { PRESENT: 0, ABSENT: 0, LATE: 0 };
  const subjects = new Map();
  const months = new Map();

  valid.forEach((record) => {
    counts[record.status] = (counts[record.status] || 0) + 1;

    const attended = isAttended(record.status) ? 1 : 0;

    const subject = record.attendance.subject;
    const subjectKey = String(subject?._id || "unknown");

    if (!subjects.has(subjectKey)) {
      subjects.set(subjectKey, {
        subjectId: subject?._id || null,
        subjectCode: subject?.subjectCode || "—",
        subjectName: subject?.subjectName || "Unknown subject",
        total: 0,
        attended: 0,
        present: 0,
        late: 0,
        absent: 0,
      });
    }

    const subjectStats = subjects.get(subjectKey);
    subjectStats.total += 1;
    subjectStats.attended += attended;
    subjectStats[record.status.toLowerCase()] += 1;

    const date = new Date(record.attendance.attendanceDate);
    const monthKey = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;

    if (!months.has(monthKey)) {
      months.set(monthKey, { month: monthKey, total: 0, attended: 0 });
    }

    const monthStats = months.get(monthKey);
    monthStats.total += 1;
    monthStats.attended += attended;
  });

  const total = valid.length;
  const attended = counts.PRESENT + counts.LATE;

  return {
    summary: {
      total,
      attended,
      present: counts.PRESENT,
      late: counts.LATE,
      absent: counts.ABSENT,
      percentage: percent(attended, total),
    },

    bySubject: [...subjects.values()]
      .map((item) => ({ ...item, percentage: percent(item.attended, item.total) }))
      .sort((a, b) => a.subjectCode.localeCompare(b.subjectCode)),

    byMonth: [...months.values()]
      .map((item) => ({ ...item, percentage: percent(item.attended, item.total) }))
      .sort((a, b) => a.month.localeCompare(b.month)),

    records: valid.map((record) => ({
      id: record._id,
      status: record.status,
      remarks: record.remarks,
      date: record.attendance.attendanceDate,
      subject: record.attendance.subject,
      faculty: record.attendance.faculty,
    })),
  };
};

/*
|--------------------------------------------------------------------------
| Results
|--------------------------------------------------------------------------
*/

const getResults = async (student) => {
  const results = await ExamResult.find({ student: student._id })
    .populate({
      path: "exam",
      select: "examName examType semester examDate maxMarks subject",
      populate: { path: "subject", select: "subjectCode subjectName credits" },
    })
    .lean();

  const items = results
    .filter((result) => result.exam)
    .sort((a, b) => new Date(b.exam.examDate) - new Date(a.exam.examDate))
    .map((result) => ({
      id: result._id,
      exam: result.exam,
      marksObtained: result.marksObtained,
      maxMarks: result.exam.maxMarks,
      percentage: percent(result.marksObtained, result.exam.maxMarks),
      grade: result.grade,
      remarks: result.remarks,
    }));

  const obtained = items.reduce((sum, item) => sum + item.marksObtained, 0);
  const max = items.reduce((sum, item) => sum + item.maxMarks, 0);

  return {
    items,
    summary: {
      exams: items.length,
      marksObtained: obtained,
      maxMarks: max,
      percentage: percent(obtained, max),
    },
  };
};

/*
|--------------------------------------------------------------------------
| Fees
|--------------------------------------------------------------------------
*/

const getFees = async (student) => {
  const fees = await StudentFee.find({ student: student._id })
    .populate({
      path: "feeStructure",
      select: "course semester academicYear tuitionFee examFee libraryFee otherFee totalAmount",
      populate: { path: "course", select: "courseCode courseName" },
    })
    .sort({ createdAt: -1 })
    .lean();

  const items = fees.map((fee) => {
    const awaitingVerification = fee.payments
      .filter(isOpenRequest)
      .reduce((sum, payment) => sum + payment.amount, 0);

    return {
      ...fee,
      id: fee._id,
      awaitingVerification,
      payableNow: Math.max(fee.pendingAmount - awaitingVerification, 0),
      payments: fee.payments
        .map(({ requestedBy, verifiedBy, ...payment }) => ({
          ...payment,
          id: payment._id,
          status: payment.status || "SUCCESS",
        }))
        .sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate)),
    };
  });

  const sum = (key) => items.reduce((total, item) => total + (item[key] || 0), 0);

  return {
    items,
    summary: {
      totalAmount: sum("totalAmount"),
      paidAmount: sum("paidAmount"),
      pendingAmount: sum("pendingAmount"),
      awaitingVerification: sum("awaitingVerification"),
    },
    paymentOptions: getPaymentOptions(),
  };
};

/*
|--------------------------------------------------------------------------
| Full Report
|--------------------------------------------------------------------------
*/

const getReport = async (student) => {
  const [profile, attendance, results, fees] = await Promise.all([
    getProfile(student),
    getAttendance(student),
    getResults(student),
    getFees(student),
  ]);

  return {
    generatedAt: new Date(),
    profile,
    attendance: {
      summary: attendance.summary,
      bySubject: attendance.bySubject,
    },
    results,
    fees: {
      summary: fees.summary,
      items: fees.items.map(({ payments, ...fee }) => fee),
    },
  };
};

export default {
  getProfile,
  getAttendance,
  getResults,
  getFees,
  getReport,
};
