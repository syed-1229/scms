import mongoose from "mongoose";

import ATTENDANCE_STATUS from "../constants/attendanceStatus.js";

const attendanceRecordSchema = new mongoose.Schema(
  {
    attendance: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Attendance",
      required: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },

    status: {
      type: String,
      enum: Object.values(ATTENDANCE_STATUS),
      required: true,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

/*
|--------------------------------------------------------------------------
| One attendance record per student per session
|--------------------------------------------------------------------------
*/

attendanceRecordSchema.index(
  {
    attendance: 1,
    student: 1,
  },
  {
    unique: true,
  }
);

attendanceRecordSchema.methods.toResponse = function () {
  return {
    id: this._id,
    attendance: this.attendance,
    student: this.student,
    status: this.status,
    remarks: this.remarks,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const AttendanceRecord = mongoose.model(
  "AttendanceRecord",
  attendanceRecordSchema
);

export default AttendanceRecord;