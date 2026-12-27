import express from "express";

import departmentController from "../controllers/department.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import {
  createDepartmentValidator,
  updateDepartmentValidator,
} from "../validators/department.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Department Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  auth,
  roles(ROLES.ADMIN),
  createDepartmentValidator,
  validate,
  departmentController.create
);

router.get(
  "/",
  auth,
  departmentController.getAll
);

router.get(
  "/:id",
  auth,
  departmentController.getById
);

router.put(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  updateDepartmentValidator,
  validate,
  departmentController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  departmentController.remove
);

export default router;