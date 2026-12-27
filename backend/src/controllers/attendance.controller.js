import asyncHandler from "../utils/asyncHandler.js";

import attendanceService from "../services/attendance/attendance.service.js";

import { resolveFacultyScope } from "../services/attendance/attendance.access.js";


/*
|--------------------------------------------------------------------------
| Create Attendance
|--------------------------------------------------------------------------
*/

const create = asyncHandler(async (req, res) => {

  const facultyId = await resolveFacultyScope(req.user);

  const attendance = await attendanceService.create(
    facultyId ? { ...req.body, faculty: facultyId } : req.body
  );

  res.status(201).json({
    success: true,
    message: "Attendance created successfully.",
    data: attendance,
  });

});


/*
|--------------------------------------------------------------------------
| Get All Attendance
|--------------------------------------------------------------------------
*/

const getAll = asyncHandler(async (req, res) => {

  const facultyId = await resolveFacultyScope(req.user);

  const result = await attendanceService.getAll(
    req.query,
    facultyId
  );

  res.status(200).json({
    success: true,
    data: result,
  });

});


/*
|--------------------------------------------------------------------------
| Get Attendance By Id
|--------------------------------------------------------------------------
*/

const getById = asyncHandler(async (req, res) => {

  const facultyId = await resolveFacultyScope(req.user);

  const attendance = await attendanceService.getById(
    req.params.id,
    facultyId
  );

  res.status(200).json({
    success: true,
    data: attendance,
  });

});


/*
|--------------------------------------------------------------------------
| Update Attendance
|--------------------------------------------------------------------------
*/

const update = asyncHandler(async (req, res) => {

  const facultyId = await resolveFacultyScope(req.user);

  const attendance = await attendanceService.update(
    req.params.id,
    facultyId ? { ...req.body, faculty: facultyId } : req.body,
    facultyId
  );

  res.status(200).json({
    success: true,
    message: "Attendance updated successfully.",
    data: attendance,
  });

});


/*
|--------------------------------------------------------------------------
| Delete Attendance
|--------------------------------------------------------------------------
*/

const remove = asyncHandler(async (req, res) => {

  const facultyId = await resolveFacultyScope(req.user);

  const result = await attendanceService.remove(
    req.params.id,
    facultyId
  );

  res.status(200).json({
    success: true,
    ...result,
  });

});


export default {
  create,
  getAll,
  getById,
  update,
  remove,
};