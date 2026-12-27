import express from "express";

import facultyController from "../controllers/faculty.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import {
  createFacultyValidator,
  updateFacultyValidator,
} from "../validators/faculty.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Faculty Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  auth,
  roles(ROLES.ADMIN),
  createFacultyValidator,
  validate,
  facultyController.create
);

router.get(
  "/",
  auth,
  facultyController.getAll
);

router.get(
  "/:id",
  auth,
  facultyController.getById
);

router.put(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  updateFacultyValidator,
  validate,
  facultyController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  facultyController.remove
);

export default router;