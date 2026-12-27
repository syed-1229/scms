import studentService from "../services/student.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/*
|--------------------------------------------------------------------------
| Create Student
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {
  const student = await studentService.create(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "Student created successfully.",
      student
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Students
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {
  const students = await studentService.getAll(req.query);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Students fetched successfully.",
      students
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Student By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {
  const student = await studentService.getById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Student fetched successfully.",
      student
    )
  );
});

/*
|--------------------------------------------------------------------------
| Update Student
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {
  const student = await studentService.update(
    req.params.id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Student updated successfully.",
      student
    )
  );
});

/*
|--------------------------------------------------------------------------
| Delete Student
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {
  const result = await studentService.remove(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const studentController = {
  create,
  getAll,
  getById,
  update,
  remove,
};

export default studentController;