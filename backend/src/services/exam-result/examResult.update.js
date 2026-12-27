import Exam from "../../models/Exam.js";
import ExamResult from "../../models/ExamResult.js";

import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";

import validateExamResult from "./examResult.validation.js";
import { isExamInScope } from "../exam/exam.access.js";

const EDITABLE_FIELDS = [
  "exam",
  "student",
  "marksObtained",
  "grade",
  "remarks",
];

/*
|--------------------------------------------------------------------------
| Update Exam Result
|--------------------------------------------------------------------------
*/

const updateExamResult = async (
  resultId,
  resultData,
  scope = null
) => {

  validateObjectId(resultId, "Exam result");

  /*
  |--------------------------------------------------------------------------
  | Find Existing Result
  |--------------------------------------------------------------------------
  */

  const result =
    await ExamResult.findById(
      resultId
    );

  if (!result) {
    throw new ApiError(
      404,
      "Exam result not found."
    );
  }

  // The result being edited must belong to one of the caller's exams
  const currentExam = await Exam.findById(result.exam);

  if (scope && (!currentExam || !isExamInScope(currentExam, scope))) {
    throw new ApiError(404, "Exam result not found.");
  }

  /*
  |--------------------------------------------------------------------------
  | Validate Updated Data (the target exam must be in scope too)
  |--------------------------------------------------------------------------
  */

  await validateExamResult({

    exam:
      resultData.exam ||
      result.exam,

    student:
      resultData.student ||
      result.student,

    marksObtained:
      resultData.marksObtained ??
      result.marksObtained,

    ignoreResultId:
      result._id,

  }, scope);

  /*
  |--------------------------------------------------------------------------
  | Update Fields
  |--------------------------------------------------------------------------
  */

  EDITABLE_FIELDS.forEach((field) => {
    if (resultData[field] !== undefined) {
      result[field] = resultData[field];
    }
  });

  await result.save();

  return result;

};

export default updateExamResult;
