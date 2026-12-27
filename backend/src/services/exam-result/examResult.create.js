import ExamResult from "../../models/ExamResult.js";

import validateExamResult from "./examResult.validation.js";

/*
|--------------------------------------------------------------------------
| Create Exam Result
|--------------------------------------------------------------------------
| `scope` limits faculty to exams for their own subjects (null = admin).
*/

const createExamResult = async (
  resultData,
  scope = null
) => {

  /*
  |--------------------------------------------------------------------------
  | Validate Data & Access
  |--------------------------------------------------------------------------
  */

  await validateExamResult(
    resultData,
    scope
  );

  /*
  |--------------------------------------------------------------------------
  | Create Result
  |--------------------------------------------------------------------------
  */

  const result =
    await ExamResult.create({

      exam:
        resultData.exam,

      student:
        resultData.student,

      marksObtained:
        resultData.marksObtained,

      grade:
        resultData.grade || "",

      remarks:
        resultData.remarks || "",

    });

  return result;

};

export default createExamResult;
