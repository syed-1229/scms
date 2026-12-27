import Attendance from "../../models/Attendance.js";
import AttendanceRecord from "../../models/AttendanceRecord.js";

import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";
import withTransaction from "../../helpers/withTransaction.js";

import { assertOwnership } from "./attendance.access.js";


/*
|--------------------------------------------------------------------------
| Delete Attendance
|--------------------------------------------------------------------------
*/

const remove = async (attendanceId, facultyId = null) => {
  validateObjectId(attendanceId, "Attendance");


  const attendance = await Attendance.findById(attendanceId);

  if (!attendance) {
    throw new ApiError(
      404,
      "Attendance not found."
    );
  }

  assertOwnership(attendance, facultyId);


  return withTransaction(async (session) => {

    /*
    |--------------------------------------------------------------------------
    | Delete Attendance Records
    |--------------------------------------------------------------------------
    */

    await AttendanceRecord.deleteMany(
      {
        attendance: attendanceId,
      },
      {
        session,
      }
    );


    /*
    |--------------------------------------------------------------------------
    | Delete Attendance Session
    |--------------------------------------------------------------------------
    */

    await Attendance.deleteOne(
      {
        _id: attendanceId,
      },
      {
        session,
      }
    );


    return {
      message: "Attendance deleted successfully.",
    };

  });
};


export default remove;