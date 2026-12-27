import express from "express";

import studentController from "../controllers/student.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import {
  createStudentValidator,
  updateStudentValidator,
} from "../validators/student.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Student Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  auth,
  roles(ROLES.ADMIN),
  createStudentValidator,
  validate,
  studentController.create
);

router.get(
  "/",
  auth,
  roles(ROLES.ADMIN, ROLES.FACULTY),
  studentController.getAll
);

router.get(
  "/:id",
  auth,
  roles(ROLES.ADMIN, ROLES.FACULTY),
  studentController.getById
);

router.put(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  updateStudentValidator,
  validate,
  studentController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  studentController.remove
);

export default router;