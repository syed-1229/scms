import Exam from "../../models/Exam.js";
import ExamResult from "../../models/ExamResult.js";

import ApiError from "../../utils/ApiError.js";



/*
|--------------------------------------------------------------------------
| Delete Exam
|--------------------------------------------------------------------------
*/

const deleteExam = async (examId) => {


  /*
  |--------------------------------------------------------------------------
  | Check Exam Exists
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
  | Delete Exam Results
  |--------------------------------------------------------------------------
  */

  await ExamResult.deleteMany({
    exam: examId,
  });



  /*
  |--------------------------------------------------------------------------
  | Delete Exam
  |--------------------------------------------------------------------------
  */

  await Exam.findByIdAndDelete(
    examId
  );



  return true;

};



export default deleteExam;