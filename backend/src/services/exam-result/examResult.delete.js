import Exam from "../../models/Exam.js";
import ExamResult from "../../models/ExamResult.js";

import ApiError from "../../utils/ApiError.js";
import validateObjectId from "../../utils/validateObjectId.js";

import { isExamInScope } from "../exam/exam.access.js";

/*
|--------------------------------------------------------------------------
| Delete Exam Result
|--------------------------------------------------------------------------
*/

const deleteExamResult = async (
  resultId,
  scope = null
) => {

  validateObjectId(resultId, "Exam result");

  /*
  |--------------------------------------------------------------------------
  | Check Result Exists (and belongs to the caller's exams)
  |--------------------------------------------------------------------------
  */

  const result =
    await ExamResult.findById(
      resultId
    );

  const exam = result && (await Exam.findById(result.exam));

  if (!result || (scope && (!exam || !isExamInScope(exam, scope)))) {
    throw new ApiError(
      404,
      "Exam result not found."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Delete Result
  |--------------------------------------------------------------------------
  */

  await ExamResult.findByIdAndDelete(
    resultId
  );

  return true;

};

export default deleteExamResult;
