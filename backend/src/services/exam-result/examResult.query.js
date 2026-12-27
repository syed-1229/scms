import ExamResult from "../../models/ExamResult.js";

import ApiError from "../../utils/ApiError.js";

import getPagination from "../../utils/pagination.js";

import Exam from "../../models/Exam.js";
import validateObjectId from "../../utils/validateObjectId.js";
import { isExamInScope, scopedExamIds } from "../exam/exam.access.js";

const EXAM_POPULATE = {
  path: "exam",
  select: "examName examType semester maxMarks subject course",
  populate: { path: "subject", select: "subjectCode subjectName" },
};



/*
|--------------------------------------------------------------------------
| Get All Exam Results
|--------------------------------------------------------------------------
*/

const getAll = async (
  query = {},
  scope = null
) => {


  const {
    page,
    limit,
  } = getPagination(
    query.page,
    query.limit
  );



  const filter = {};



  if (query.exam) {

    filter.exam =
      query.exam;

  }



  // Faculty only see results for exams of their own subjects
  if (scope) {
    const allowed = (await scopedExamIds(scope)).map(String);

    filter.exam = query.exam
      ? (allowed.includes(String(query.exam)) ? query.exam : { $in: [] })
      : { $in: allowed };
  }



  if (query.student) {

    filter.student =
      query.student;

  }



  const skip =
    (page - 1) * limit;



  const [
    items,
    total,
  ] = await Promise.all([



    ExamResult.find(filter)


      .populate(EXAM_POPULATE)


      .populate(
        "student",
        "studentId firstName lastName email semester"
      )


      .sort({
        createdAt: -1,
      })


      .skip(skip)


      .limit(limit),



    ExamResult.countDocuments(
      filter
    ),


  ]);



  return {

    items,

    pagination: {

      total,

      page,

      limit,

      totalPages:
        Math.ceil(
          total / limit
        ),

    },

  };

};




/*
|--------------------------------------------------------------------------
| Get Result By ID
|--------------------------------------------------------------------------
*/

const getById = async (
  resultId,
  scope = null
) => {

  validateObjectId(resultId, "Exam result");



  const result =
    await ExamResult.findById(
      resultId
    )

      .populate(EXAM_POPULATE)


      .populate(
        "student",
        "studentId firstName lastName email semester"
      );



  if (!result) {

    throw new ApiError(
      404,
      "Exam result not found."
    );

  }

  if (scope) {
    const exam = await Exam.findById(result.exam?._id || result.exam);

    if (!exam || !isExamInScope(exam, scope)) {
      throw new ApiError(404, "Exam result not found.");
    }
  }




  return result;

};



export {
  getAll,
  getById,
};