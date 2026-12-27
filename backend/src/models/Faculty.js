import mongoose from "mongoose";

import STATUS from "../constants/status.js";
import GENDER from "../constants/gender.js";

const facultySchema = new mongoose.Schema(
  {
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    employeeId: {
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

    qualification: {
      type: String,
      required: true,
      trim: true,
    },

    specialization: {
      type: String,
      trim: true,
      default: "",
    },

    experience: {
      type: Number,
      default: 0,
      min: 0,
    },

    joiningDate: {
      type: Date,
      required: true,
    },

    salary: {
      type: Number,
      default: 0,
      min: 0,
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

facultySchema.index({ employeeId: 1 }, { unique: true });
facultySchema.index({ email: 1 }, { unique: true });

/*
|--------------------------------------------------------------------------
| Response Object
|--------------------------------------------------------------------------
*/

facultySchema.methods.toResponse = function () {
  return {
    id: this._id,
    department: this.department,
    user: this.user,
    employeeId: this.employeeId,
    firstName: this.firstName,
    lastName: this.lastName,
    email: this.email,
    phone: this.phone,
    gender: this.gender,
    qualification: this.qualification,
    specialization: this.specialization,
    experience: this.experience,
    joiningDate: this.joiningDate,
    salary: this.salary,
    address: this.address,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Faculty = mongoose.model("Faculty", facultySchema);

export default Faculty;