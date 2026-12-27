import express from "express";

import authRoutes from "./auth.routes.js";
import departmentRoutes from "./department.routes.js";
import courseRoutes from "./course.routes.js";
import subjectRoutes from "./subject.routes.js";
import facultyRoutes from "./faculty.routes.js";
import studentRoutes from "./student.routes.js";
import attendanceRoutes from "./attendance.routes.js";
import examRoutes from "./exam.routes.js";
import examResultRoutes from "./examResult.routes.js";
import feeStructureRoutes from "./feeStructure.routes.js";
import studentFeeRoutes from "./studentFee.routes.js";
import timetableRoutes from "./timetable.routes.js";
import announcementRoutes from "./announcement.routes.js";
import meRoutes from "./me.routes.js";
import publicRoutes from "./public.routes.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Health Check
|--------------------------------------------------------------------------
*/

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "SCMS API is running successfully 🚀",
  });
});

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/

router.use("/auth", authRoutes);
router.use("/departments", departmentRoutes);
router.use("/courses", courseRoutes);
router.use("/subjects", subjectRoutes);
router.use("/faculties", facultyRoutes);
router.use("/students", studentRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/exams", examRoutes);
router.use("/exam-results", examResultRoutes);
router.use("/fee-structures", feeStructureRoutes);
router.use("/student-fees", studentFeeRoutes);
router.use("/timetables", timetableRoutes);
router.use("/announcements", announcementRoutes);
router.use("/me", meRoutes);
router.use("/public", publicRoutes);

export default router;