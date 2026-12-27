import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
  {
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subject",
      required: true,
    },

    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Faculty",
      required: true,
    },

    semester: {
      type: Number,
      required: true,
      min: 1,
    },

    attendanceDate: {
      type: Date,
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
| Prevent duplicate attendance sessions
|--------------------------------------------------------------------------
*/

attendanceSchema.index(
  {
    subject: 1,
    faculty: 1,
    attendanceDate: 1,
  },
  {
    unique: true,
  }
);

attendanceSchema.methods.toResponse = function () {
  return {
    id: this._id,
    department: this.department,
    course: this.course,
    subject: this.subject,
    faculty: this.faculty,
    semester: this.semester,
    attendanceDate: this.attendanceDate,
    remarks: this.remarks,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;