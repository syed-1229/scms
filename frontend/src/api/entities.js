import client from "./client";
import createResource from "./resource";

export const departmentsApi = createResource("/departments");
export const coursesApi = createResource("/courses");
export const subjectsApi = createResource("/subjects");
export const facultyApi = createResource("/faculties");
export const studentsApi = createResource("/students");
export const attendanceApi = createResource("/attendance");
export const examsApi = createResource("/exams");
export const examResultsApi = createResource("/exam-results");
export const feeStructuresApi = createResource("/fee-structures");
export const studentFeesApi = createResource("/student-fees");
export const timetablesApi = createResource("/timetables");
export const announcementsApi = createResource("/announcements");

// Approve / reject a payment a student submitted (admin)
export const verifyStudentFeePayment = (feeId, paymentId, action) =>
  client
    .patch(`/student-fees/${feeId}/payments/${paymentId}`, { action })
    .then((res) => res.data);
