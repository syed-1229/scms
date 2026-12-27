import mongoose from "mongoose";

import STATUS from "../constants/status.js";



const feeStructureSchema = new mongoose.Schema(

  {

    course: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Course",

      required: true,

    },


    semester: {

      type: Number,

      required: true,

      min: 1,

    },


    academicYear: {

      type: String,

      required: true,

      trim: true,

    },


    tuitionFee: {

      type: Number,

      required: true,

      min: 0,

    },


    examFee: {

      type: Number,

      default: 0,

      min: 0,

    },


    libraryFee: {

      type: Number,

      default: 0,

      min: 0,

    },


    otherFee: {

      type: Number,

      default: 0,

      min: 0,

    },


    totalAmount: {

      type: Number,

      required: true,

      min: 0,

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



const FeeStructure =
  mongoose.model(
    "FeeStructure",
    feeStructureSchema
  );



export default FeeStructure;