import express from "express";

import announcementController from "../controllers/announcement.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import { announcementValidator } from "../validators/announcement.validator.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Announcement Routes
|--------------------------------------------------------------------------
| Everyone signed in can read. Faculty and admins can publish; ownership
| for edit/delete is enforced in the service.
*/

router.get("/", auth, announcementController.getAll);

router.get("/:id", auth, announcementController.getById);

router.post(
  "/",
  auth,
  roles(ROLES.FACULTY, ROLES.ADMIN),
  announcementValidator,
  validate,
  announcementController.create
);

router.put(
  "/:id",
  auth,
  roles(ROLES.FACULTY, ROLES.ADMIN),
  announcementValidator,
  validate,
  announcementController.update
);

router.delete(
  "/:id",
  auth,
  roles(ROLES.FACULTY, ROLES.ADMIN),
  announcementController.remove
);

export default router;
