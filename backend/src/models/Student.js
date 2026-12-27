import mongoose from "mongoose";

import STATUS from "../constants/status.js";
import GENDER from "../constants/gender.js";

const studentSchema = new mongoose.Schema(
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

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    studentId: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      unique: true,
    },

    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    gender: {
      type: String,
      enum: Object.values(GENDER),
      required: true,
    },

    dateOfBirth: {
      type: Date,
      required: true,
    },

    admissionDate: {
      type: Date,
      required: true,
    },

    semester: {
      type: Number,
      required: true,
      min: 1,
    },

    guardianName: {
      type: String,
      required: true,
      trim: true,
    },

    guardianPhone: {
      type: String,
      required: true,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

/*
|--------------------------------------------------------------------------
| Indexes
|--------------------------------------------------------------------------
*/

studentSchema.index({ studentId: 1 }, { unique: true });

studentSchema.index({ email: 1 }, { unique: true });

/*
|--------------------------------------------------------------------------
| Response Object
|--------------------------------------------------------------------------
*/

studentSchema.methods.toResponse = function () {
  return {
    id: this._id,
    department: this.department,
    course: this.course,
    user: this.user,
    studentId: this.studentId,
    firstName: this.firstName,
    lastName: this.lastName,
    email: this.email,
    phone: this.phone,
    gender: this.gender,
    dateOfBirth: this.dateOfBirth,
    admissionDate: this.admissionDate,
    semester: this.semester,
    guardianName: this.guardianName,
    guardianPhone: this.guardianPhone,
    address: this.address,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Student = mongoose.model("Student", studentSchema);

export default Student;