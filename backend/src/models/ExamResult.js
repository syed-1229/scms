import mongoose from "mongoose";


const examResultSchema = new mongoose.Schema(
  {

    /*
    |--------------------------------------------------------------------------
    | References
    |--------------------------------------------------------------------------
    */

    exam: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
    },


    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true,
    },


    /*
    |--------------------------------------------------------------------------
    | Marks Details
    |--------------------------------------------------------------------------
    */

    marksObtained: {
      type: Number,
      required: true,
      min: 0,
    },


    grade: {
      type: String,
      trim: true,
      default: "",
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
| Prevent Duplicate Result
|--------------------------------------------------------------------------
|
| Same student cannot have multiple results
| for the same exam
|
*/

examResultSchema.index(
  {
    exam: 1,
    student: 1,
  },
  {
    unique: true,
  }
);



/*
|--------------------------------------------------------------------------
| Response Formatter
|--------------------------------------------------------------------------
*/

examResultSchema.methods.toResponse = function () {
  return {

    id: this._id,

    exam: this.exam,
    student: this.student,

    marksObtained: this.marksObtained,
    grade: this.grade,
    remarks: this.remarks,

    createdAt: this.createdAt,
    updatedAt: this.updatedAt,

  };
};



const ExamResult = mongoose.model(
  "ExamResult",
  examResultSchema
);


export default ExamResult;