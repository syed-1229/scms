import Attendance from "../../models/Attendance.js";
import AttendanceRecord from "../../models/AttendanceRecord.js";

import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";
import withTransaction from "../../helpers/withTransaction.js";

import { assertOwnership } from "./attendance.access.js";

import validateAttendance from "./attendance.validation.js";

const updateAttendance = async (attendanceId, attendanceData, facultyId = null) => {
  validateObjectId(attendanceId, "Attendance");

  const attendance = await Attendance.findById(attendanceId);

  if (!attendance) {
    throw new ApiError(404, "Attendance not found.");
  }

  assertOwnership(attendance, facultyId);

  /*
  |--------------------------------------------------------------------------
  | Validate Request
  |--------------------------------------------------------------------------
  */

  await validateAttendance({
    ...attendanceData,
    ignoreAttendanceId: attendanceId,
  });

  return withTransaction(async (session) => {
    const {
      department,
      course,
      subject,
      faculty,
      semester,
      attendanceDate,
      remarks,
      records,
    } = attendanceData;

    /*
    |--------------------------------------------------------------------------
    | Update Attendance Session
    |--------------------------------------------------------------------------
    */

    attendance.department = department;
    attendance.course = course;
    attendance.subject = subject;
    attendance.faculty = faculty;
    attendance.semester = semester;
    attendance.attendanceDate = attendanceDate;
    attendance.remarks = remarks;

    await attendance.save({ session });

    /*
    |--------------------------------------------------------------------------
    | Remove Existing Records
    |--------------------------------------------------------------------------
    */

    await AttendanceRecord.deleteMany(
      {
        attendance: attendance._id,
      },
      { session }
    );

    /*
    |--------------------------------------------------------------------------
    | Create New Records
    |--------------------------------------------------------------------------
    */

    const attendanceRecords = records.map((record) => ({
      attendance: attendance._id,
      student: record.student,
      status: record.status,
      remarks: record.remarks || "",
    }));

    await AttendanceRecord.insertMany(attendanceRecords, {
      session,
    });

    /*
    |--------------------------------------------------------------------------
    | Return Updated Attendance
    |--------------------------------------------------------------------------
    */

    return Attendance.findById(attendance._id)
      .populate("department", "departmentCode departmentName")
      .populate("course", "courseCode courseName")
      .populate("subject", "subjectCode subjectName")
      .populate("faculty", "employeeId firstName lastName")
      .session(session);
  });
};

export default updateAttendance;