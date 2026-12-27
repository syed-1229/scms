import mongoose from "mongoose";

import Exam from "../../models/Exam.js";
import ExamResult from "../../models/ExamResult.js";
import Student from "../../models/Student.js";

import ApiError from "../../utils/ApiError.js";
import { assertExamInScope } from "../exam/exam.access.js";

/*
|--------------------------------------------------------------------------
| Validate Exam Result
|--------------------------------------------------------------------------
| `scope` (faculty) is checked as soon as the exam is loaded, so nothing
| about other faculty's exams leaks through later validation messages.
*/

const validateExamResult = async (data, scope = null) => {
  const {
    exam,
    student,
    marksObtained,
    ignoreResultId,
  } = data;

  if (!mongoose.Types.ObjectId.isValid(exam)) {
    throw new ApiError(400, "Please select a valid exam.");
  }

  if (!mongoose.Types.ObjectId.isValid(student)) {
    throw new ApiError(400, "Please select a valid student.");
  }

  /*
  |--------------------------------------------------------------------------
  | Exam Check
  |--------------------------------------------------------------------------
  */

  const examExists =
    await Exam.findById(exam);

  if (!examExists) {
    throw new ApiError(
      404,
      "Exam not found."
    );
  }

  assertExamInScope(examExists, scope);

  /*
  |--------------------------------------------------------------------------
  | Student Check — must be enrolled in the exam's course
  |--------------------------------------------------------------------------
  */

  const studentExists =
    await Student.findById(student);

  if (!studentExists) {
    throw new ApiError(
      404,
      "Student not found."
    );
  }

  if (String(studentExists.course) !== String(examExists.course)) {
    throw new ApiError(
      400,
      "This student is not enrolled in the exam's course."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Marks Validation
  |--------------------------------------------------------------------------
  */

  const marks = Number(marksObtained);

  if (
    marksObtained === undefined ||
    marksObtained === "" ||
    Number.isNaN(marks)
  ) {
    throw new ApiError(
      400,
      "Marks obtained is required."
    );
  }

  if (
    marks < 0
  ) {
    throw new ApiError(
      400,
      "Marks cannot be negative."
    );
  }

  if (
    marks >
    examExists.maxMarks
  ) {
    throw new ApiError(
      400,
      `Marks cannot exceed maximum marks (${examExists.maxMarks}).`
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Duplicate Check — one result per student per exam
  |--------------------------------------------------------------------------
  */

  const duplicate = await ExamResult.exists({
    exam,
    student,
    ...(ignoreResultId ? { _id: { $ne: ignoreResultId } } : {}),
  });

  if (duplicate) {
    throw new ApiError(
      409,
      "A result for this student already exists for this exam. Edit it instead."
    );
  }

  return examExists;
};

export default validateExamResult;
