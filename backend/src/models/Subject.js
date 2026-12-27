import mongoose from "mongoose";

import STATUS from "../constants/status.js";

const subjectSchema = new mongoose.Schema(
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

    subjectCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    subjectName: {
      type: String,
      required: true,
      trim: true,
    },

    semester: {
      type: Number,
      required: true,
      min: 1,
    },

    credits: {
      type: Number,
      required: true,
      min: 1,
    },

    description: {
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
| Response Object
|--------------------------------------------------------------------------
*/

subjectSchema.methods.toResponse = function () {
  return {
    id: this._id,
    department: this.department,
    course: this.course,
    subjectCode: this.subjectCode,
    subjectName: this.subjectName,
    semester: this.semester,
    credits: this.credits,
    description: this.description,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Subject = mongoose.model("Subject", subjectSchema);

export default Subject;