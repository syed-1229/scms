import createAttendance from "./attendance.create.js";

import {
  getAll,
  getById,
} from "./attendance.query.js";

import updateAttendance from "./attendance.update.js";

import removeAttendance from "./attendance.delete.js";


const attendanceService = {
  /*
  |--------------------------------------------------------------------------
  | Create Attendance
  |--------------------------------------------------------------------------
  */

  create: createAttendance,


  /*
  |--------------------------------------------------------------------------
  | Get Attendance
  |--------------------------------------------------------------------------
  */

  getAll,

  getById,


  /*
  |--------------------------------------------------------------------------
  | Update Attendance
  |--------------------------------------------------------------------------
  */

  update: updateAttendance,


  /*
  |--------------------------------------------------------------------------
  | Delete Attendance
  |--------------------------------------------------------------------------
  */

  remove: removeAttendance,
};


export default attendanceService;