import mongoose from "mongoose";

import STATUS from "../constants/status.js";


const examSchema = new mongoose.Schema(
  {
    /*
    |--------------------------------------------------------------------------
    | Academic References
    |--------------------------------------------------------------------------
    */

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


    /*
    |--------------------------------------------------------------------------
    | Exam Details
    |--------------------------------------------------------------------------
    */

    examName: {
      type: String,
      required: true,
      trim: true,
    },


    examType: {
      type: String,
      required: true,
      enum: [
        "INTERNAL",
        "EXTERNAL",
        "PRACTICAL",
      ],
    },


    semester: {
      type: Number,
      required: true,
      min: 1,
    },


    examDate: {
      type: Date,
      required: true,
    },


    maxMarks: {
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
| Response Formatter
|--------------------------------------------------------------------------
*/

examSchema.methods.toResponse = function () {
  return {
    id: this._id,

    department: this.department,
    course: this.course,
    subject: this.subject,
    faculty: this.faculty,

    examName: this.examName,
    examType: this.examType,
    semester: this.semester,
    examDate: this.examDate,
    maxMarks: this.maxMarks,

    description: this.description,
    status: this.status,

    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};



const Exam = mongoose.model(
  "Exam",
  examSchema
);


export default Exam;