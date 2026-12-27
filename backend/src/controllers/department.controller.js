import departmentService from "../services/department.service.js";

import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

/*
|--------------------------------------------------------------------------
| Create Department
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {
  const department = await departmentService.create(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "Department created successfully.",
      department
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Departments
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {
const departments = await departmentService.getAll(req.query);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Departments fetched successfully.",
      departments
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Department By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {
  const department = await departmentService.getById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Department fetched successfully.",
      department
    )
  );
});

/*
|--------------------------------------------------------------------------
| Update Department
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {
  const department = await departmentService.update(
    req.params.id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Department updated successfully.",
      department
    )
  );
});

/*
|--------------------------------------------------------------------------
| Delete Department
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {
  const result = await departmentService.remove(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const departmentController = {
  create,
  getAll,
  getById,
  update,
  remove,
};

export default departmentController;