import courseService from "../services/course.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/*
|--------------------------------------------------------------------------
| Create Course
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {
  const course = await courseService.create(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "Course created successfully.",
      course
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Courses
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {
  const courses = await courseService.getAll(req.query);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Courses fetched successfully.",
      courses
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Course By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {
  const course = await courseService.getById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Course fetched successfully.",
      course
    )
  );
});

/*
|--------------------------------------------------------------------------
| Update Course
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {
  const course = await courseService.update(
    req.params.id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Course updated successfully.",
      course
    )
  );
});

/*
|--------------------------------------------------------------------------
| Delete Course
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {
  const result = await courseService.remove(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const courseController = {
  create,
  getAll,
  getById,
  update,
  remove,
};

export default courseController;