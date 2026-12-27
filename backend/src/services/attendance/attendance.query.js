import Attendance from "../../models/Attendance.js";
import AttendanceRecord from "../../models/AttendanceRecord.js";

import ApiError from "../../utils/ApiError.js";
import getPagination from "../../utils/pagination.js";
import validateObjectId from "../../utils/validateObjectId.js";

import { assertOwnership } from "./attendance.access.js";

/*
|--------------------------------------------------------------------------
| Get All Attendance Sessions
|--------------------------------------------------------------------------
*/

const getAll = async (query = {}, facultyId = null) => {
  const { page = 1, limit = 10 } = query;

  const filter = facultyId ? { faculty: facultyId } : {};

  const { skip } = getPagination(page, limit);

  const [attendanceSessions, total] = await Promise.all([
    Attendance.find(filter)
      .populate("department", "departmentCode departmentName")
      .populate("course", "courseCode courseName")
      .populate("subject", "subjectCode subjectName")
      .populate("faculty", "employeeId firstName lastName")
      .sort({ attendanceDate: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),

    Attendance.countDocuments(filter),
  ]);

  /*
  |--------------------------------------------------------------------------
  | Student Count
  |--------------------------------------------------------------------------
  */

  const items = await Promise.all(
    attendanceSessions.map(async (attendance) => {
      const studentCount = await AttendanceRecord.countDocuments({
        attendance: attendance._id,
      });

      return {
        ...attendance,
        id: attendance._id,
        studentCount,
      };
    })
  );

  return {
    items,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

/*
|--------------------------------------------------------------------------
| Get Attendance By Id
|--------------------------------------------------------------------------
*/

const getById = async (attendanceId, facultyId = null) => {
  validateObjectId(attendanceId, "Attendance");

  const attendance = await Attendance.findById(attendanceId)
    .populate("department", "departmentCode departmentName")
    .populate("course", "courseCode courseName")
    .populate("subject", "subjectCode subjectName")
    .populate("faculty", "employeeId firstName lastName")
    .lean();

  if (!attendance) {
    throw new ApiError(404, "Attendance not found.");
  }

  assertOwnership(attendance, facultyId);

  const records = await AttendanceRecord.find({
    attendance: attendanceId,
  })
    .populate(
      "student",
      "studentId firstName lastName email semester"
    )
    .sort({ createdAt: 1 })
    .lean();

  return {
    ...attendance,
    id: attendance._id,
    records,
  };
};

export {
  getAll,
  getById,
};