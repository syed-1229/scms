import facultyService from "../services/faculty.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/*
|--------------------------------------------------------------------------
| Create Faculty
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {
  const faculty = await facultyService.create(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "Faculty created successfully.",
      faculty
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Faculty
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {
  const faculties = await facultyService.getAll(req.query);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Faculty fetched successfully.",
      faculties
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Faculty By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {
  const faculty = await facultyService.getById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Faculty fetched successfully.",
      faculty
    )
  );
});

/*
|--------------------------------------------------------------------------
| Update Faculty
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {
  const faculty = await facultyService.update(
    req.params.id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Faculty updated successfully.",
      faculty
    )
  );
});

/*
|--------------------------------------------------------------------------
| Delete Faculty
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {
  const result = await facultyService.remove(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const facultyController = {
  create,
  getAll,
  getById,
  update,
  remove,
};

export default facultyController;