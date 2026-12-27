import Attendance from "../../models/Attendance.js";
import AttendanceRecord from "../../models/AttendanceRecord.js";

import validateAttendance from "./attendance.validation.js";

import withTransaction from "../../helpers/withTransaction.js";

const createAttendance = async (attendanceData) => {
  await validateAttendance(attendanceData);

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
    | Create Attendance Session
    |--------------------------------------------------------------------------
    */

    const [attendance] = await Attendance.create(
      [
        {
          department,
          course,
          subject,
          faculty,
          semester,
          attendanceDate,
          remarks,
        },
      ],
      { session }
    );

    /*
    |--------------------------------------------------------------------------
    | Prepare Attendance Records
    |--------------------------------------------------------------------------
    */

    const attendanceRecords = records.map((record) => ({
      attendance: attendance._id,
      student: record.student,
      status: record.status,
      remarks: record.remarks || "",
    }));

    /*
    |--------------------------------------------------------------------------
    | Bulk Insert Records
    |--------------------------------------------------------------------------
    */

    await AttendanceRecord.insertMany(attendanceRecords, {
      session,
    });

    /*
    |--------------------------------------------------------------------------
    | Return Populated Attendance
    |--------------------------------------------------------------------------
    */

    const result = await Attendance.findById(attendance._id)
      .populate("department", "departmentCode departmentName")
      .populate("course", "courseCode courseName")
      .populate("subject", "subjectCode subjectName")
      .populate("faculty", "employeeId firstName lastName")
      .session(session);

    return result.toResponse();
  });
};

export default createAttendance;