import mongoose from "mongoose";

import PAYMENT_STATUS from "../constants/paymentStatus.js";



const studentFeeSchema = new mongoose.Schema(

  {

    student: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "Student",

      required: true,

    },


    feeStructure: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "FeeStructure",

      required: true,

    },


    totalAmount: {

      type: Number,

      required: true,

      min: 0,

    },


    paidAmount: {

      type: Number,

      default: 0,

      min: 0,

    },


    pendingAmount: {

      type: Number,

      required: true,

      min: 0,

    },


    status: {

      type: String,

      enum: [

        "PENDING",

        "PARTIAL",

        "PAID",

      ],

      default: "PENDING",

    },

    payments: [

  {

    amount: {

      type: Number,

      required: true,

      min: 0,

    },


    paymentDate: {

      type: Date,

      default: Date.now,

    },


    paymentMode: {

      type: String,

      enum: [

        "CASH",

        "ONLINE",

        "UPI",

        "CARD",

        "BANK_TRANSFER",

      ],

      default: "CASH",

    },


    transactionId: {

      type: String,

      default: "",

      trim: true,

    },


    remarks: {

      type: String,

      default: "",

      trim: true,

    },


    // Only SUCCESS payments count towards paidAmount.
    // Student-initiated payments wait for admin verification.
    status: {

      type: String,

      enum: Object.values(PAYMENT_STATUS),

      default: PAYMENT_STATUS.SUCCESS,

    },


    reference: {

      type: String,

      default: "",

      trim: true,

    },


    requestedBy: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      default: null,

    },


    verifiedBy: {

      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      default: null,

    },


    verifiedAt: {

      type: Date,

      default: null,

    },

  },

],


    remarks: {

      type: String,

      default: "",

      trim: true,

    },


  },

  {

    timestamps: true,

  }

);



// Prevent duplicate assignment

studentFeeSchema.index(

  {
    student: 1,
    feeStructure: 1,
  },

  {
    unique: true,
  }

);



const StudentFee =

  mongoose.model(

    "StudentFee",

    studentFeeSchema

  );



export default StudentFee;