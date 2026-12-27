import Exam from "../../models/Exam.js";

import ApiError from "../../utils/ApiError.js";

import validateExam from "./exam.validation.js";



/*
|--------------------------------------------------------------------------
| Update Exam
|--------------------------------------------------------------------------
*/

const updateExam = async (
  examId,
  examData
) => {


  /*
  |--------------------------------------------------------------------------
  | Find Existing Exam
  |--------------------------------------------------------------------------
  */

  const exam = await Exam.findById(examId);


  if (!exam) {

    throw new ApiError(
      404,
      "Exam not found."
    );

  }



  /*
  |--------------------------------------------------------------------------
  | Validate Updated Data
  |--------------------------------------------------------------------------
  */

  await validateExam({

    department:
      examData.department || exam.department,

    course:
      examData.course || exam.course,

    subject:
      examData.subject || exam.subject,

    faculty:
      examData.faculty || exam.faculty,

    semester:
      examData.semester || exam.semester,

    examType:
      examData.examType || exam.examType,

    maxMarks:
      examData.maxMarks || exam.maxMarks,

  });



  /*
  |--------------------------------------------------------------------------
  | Update Fields
  |--------------------------------------------------------------------------
  */

  Object.assign(
    exam,
    examData
  );



  await exam.save();



  return exam;

};



export default updateExam;