import mongoose from "mongoose";

import STATUS from "../constants/status.js";

const departmentSchema = new mongoose.Schema(
  {
    departmentCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },

    departmentName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    hod: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Faculty",
      default: null,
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
| Instance Methods
|--------------------------------------------------------------------------
*/

/*
|--------------------------------------------------------------------------
| Indexes
|--------------------------------------------------------------------------
*/

departmentSchema.index({ departmentCode: 1 }, { unique: true });

departmentSchema.index({ departmentName: 1 }, { unique: true });

/*
|--------------------------------------------------------------------------
| Instance Methods
|--------------------------------------------------------------------------
*/

departmentSchema.methods.toResponse = function () {
  return {
    id: this._id,
    departmentCode: this.departmentCode,
    departmentName: this.departmentName,
    description: this.description,
    email: this.email,
    phone: this.phone,
    hod: this.hod,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Department = mongoose.model("Department", departmentSchema);

export default Department;