import Department from "../../models/Department.js";
import Course from "../../models/Course.js";
import Subject from "../../models/Subject.js";
import Faculty from "../../models/Faculty.js";


import ApiError from "../../utils/ApiError.js";


/*
|--------------------------------------------------------------------------
| Validate Exam Data
|--------------------------------------------------------------------------
*/

const validateExam = async (data) => {

  const {
    department,
    course,
    subject,
    faculty,
    semester,
    examType,
    maxMarks,
  } = data;



  /*
  |--------------------------------------------------------------------------
  | Department Check
  |--------------------------------------------------------------------------
  */

  const departmentExists =
    await Department.findById(department);

  if (!departmentExists) {
    throw new ApiError(
      404,
      "Department not found."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Course Check
  |--------------------------------------------------------------------------
  */

  const courseExists =
    await Course.findById(course);

  if (!courseExists) {
    throw new ApiError(
      404,
      "Course not found."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Subject Check
  |--------------------------------------------------------------------------
  */

  const subjectExists =
    await Subject.findById(subject);

  if (!subjectExists) {
    throw new ApiError(
      404,
      "Subject not found."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Faculty Check
  |--------------------------------------------------------------------------
  */

  const facultyExists =
    await Faculty.findById(faculty);

  if (!facultyExists) {
    throw new ApiError(
      404,
      "Faculty not found."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Semester Validation
  |--------------------------------------------------------------------------
  */

  if (
    semester &&
    semester > courseExists.semesterCount
  ) {
    throw new ApiError(
      400,
      "Invalid semester for selected course."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Marks Validation
  |--------------------------------------------------------------------------
  */

  if (
    maxMarks &&
    maxMarks <= 0
  ) {
    throw new ApiError(
      400,
      "Maximum marks must be greater than zero."
    );
  }



  /*
  |--------------------------------------------------------------------------
  | Exam Type Validation
  |--------------------------------------------------------------------------
  */

  const allowedTypes = [
    "INTERNAL",
    "EXTERNAL",
    "PRACTICAL",
  ];


  if (
    examType &&
    !allowedTypes.includes(examType)
  ) {
    throw new ApiError(
      400,
      "Invalid exam type."
    );
  }


  return true;
};


export default validateExam;