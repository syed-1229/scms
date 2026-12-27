import express from "express";

import subjectController from "../controllers/subject.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import {
  createSubjectValidator,
  updateSubjectValidator,
} from "../validators/subject.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Subject Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/",
  auth,
  roles(ROLES.ADMIN),
  createSubjectValidator,
  validate,
  subjectController.create
);

router.get(
  "/",
  auth,
  subjectController.getAll
);

router.get(
  "/:id",
  auth,
  subjectController.getById
);

router.put(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  updateSubjectValidator,
  validate,
  subjectController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.ADMIN),
  subjectController.remove
);

export default router;