import Exam from "../../models/Exam.js";

import ApiError from "../../utils/ApiError.js";

import getPagination from "../../utils/pagination.js";

import { assertExamInScope, examScopeFilter } from "./exam.access.js";



/*
|--------------------------------------------------------------------------
| Get All Exams
|--------------------------------------------------------------------------
*/

const getAll = async (query = {}, scope = null) => {


  const {
    page,
    limit,
  } = getPagination(
    query.page,
    query.limit
  );



  // Faculty only see exams for their own subjects



  const filter = examScopeFilter(scope);



  if (query.department) {
    filter.department = query.department;
  }


  if (query.course) {
    filter.course = query.course;
  }


  if (query.subject) {
    filter.subject = query.subject;
  }


  if (query.faculty) {
    filter.faculty = query.faculty;
  }


  if (query.semester) {
    filter.semester = query.semester;
  }


  if (query.status) {
    filter.status = query.status;
  }



  const skip = (page - 1) * limit;



  const [
    items,
    total,
  ] = await Promise.all([


    Exam.find(filter)

      .populate(
        "department",
        "departmentCode departmentName"
      )

      .populate(
        "course",
        "courseCode courseName semesterCount"
      )

      .populate(
        "subject",
        "subjectCode subjectName semester"
      )

      .populate(
        "faculty",
        "employeeId firstName lastName"
      )

      .sort({
        createdAt: -1,
      })

      .skip(skip)

      .limit(limit),



    Exam.countDocuments(filter),


  ]);



  return {

    items,

    pagination: {

      total,

      page,

      limit,

      totalPages:
        Math.ceil(total / limit),

    },

  };

};




/*
|--------------------------------------------------------------------------
| Get Exam By ID
|--------------------------------------------------------------------------
*/

const getById = async (examId, scope = null) => {


  const exam = await Exam.findById(examId)


    .populate(
      "department",
      "departmentCode departmentName"
    )


    .populate(
      "course",
      "courseCode courseName semesterCount"
    )


    .populate(
      "subject",
      "subjectCode subjectName semester"
    )


    .populate(
      "faculty",
      "employeeId firstName lastName"
    );



  if (!exam) {

    throw new ApiError(
      404,
      "Exam not found."
    );

  }

  assertExamInScope(exam, scope);



  return exam;

};



export {
  getAll,
  getById,
};