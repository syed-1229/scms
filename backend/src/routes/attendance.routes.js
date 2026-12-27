import express from "express";

import attendanceController from "../controllers/attendance.controller.js";

import auth from "../middleware/auth.js";

const router = express.Router();


/*
|--------------------------------------------------------------------------
| Attendance Routes
|--------------------------------------------------------------------------
*/


// Create Attendance
router.post(
  "/",
  auth,
  attendanceController.create
);


// Get All Attendance
router.get(
  "/",
  auth,
  attendanceController.getAll
);


// Get Attendance By Id
router.get(
  "/:id",
  auth,
  attendanceController.getById
);


// Update Attendance
router.put(
  "/:id",
  auth,
  attendanceController.update
);


// Delete Attendance
router.delete(
  "/:id",
  auth,
  attendanceController.remove
);


export default router;