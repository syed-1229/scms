import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    courseCode: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    courseName: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: Number,
      required: true,
      min: 1,
    },

    semesterCount: {
      type: Number,
      required: true,
      min: 1,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE"],
      default: "ACTIVE",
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

courseSchema.methods.toResponse = function () {
  return {
    id: this._id,
    department: this.department,
    courseCode: this.courseCode,
    courseName: this.courseName,
    duration: this.duration,
    semesterCount: this.semesterCount,
    description: this.description,
    status: this.status,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

const Course = mongoose.model("Course", courseSchema);

export default Course;