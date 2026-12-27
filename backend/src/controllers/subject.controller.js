import subjectService from "../services/subject.service.js";

import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

/*
|--------------------------------------------------------------------------
| Create Subject
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {
  const subject = await subjectService.create(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "Subject created successfully.",
      subject
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get All Subjects
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {
  const subjects = await subjectService.getAll(req.query);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Subjects fetched successfully.",
      subjects
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Subject By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {
  const subject = await subjectService.getById(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Subject fetched successfully.",
      subject
    )
  );
});

/*
|--------------------------------------------------------------------------
| Update Subject
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {
  const subject = await subjectService.update(
    req.params.id,
    req.body
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Subject updated successfully.",
      subject
    )
  );
});

/*
|--------------------------------------------------------------------------
| Delete Subject
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {
  const result = await subjectService.remove(req.params.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const subjectController = {
  create,
  getAll,
  getById,
  update,
  remove,
};

export default subjectController;