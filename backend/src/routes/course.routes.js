import express from "express";

import courseController from "../controllers/course.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import {
  createCourseValidator,
  updateCourseValidator,
} from "../validators/course.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Course Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  auth,
  roles(ROLES.ADMIN),
  createCourseValidator,
  validate,
  courseController.create
);

router.get(
  "/",
  auth,
  courseController.getAll
);

router.get(
  "/:id",
  auth,
  courseController.getById
);

router.put(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  updateCourseValidator,
  validate,
  courseController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  courseController.remove
);

export default router;