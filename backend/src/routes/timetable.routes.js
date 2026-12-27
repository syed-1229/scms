import { Router } from "express";

import {

  createTimetable,

  getTimetables,

  getTimetableById,

  updateTimetable,

  deleteTimetable,

} from "../controllers/timetable.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import ROLES from "../constants/roles.js";




const router = Router();



router.post(
  "/",
  auth, roles(ROLES.ADMIN),
  createTimetable
);

router.get(
  "/",
  auth,
  getTimetables
);

router.get(
  "/:id",
  auth,
  getTimetableById
);

router.put(
  "/:id",
  auth, roles(ROLES.ADMIN),
  updateTimetable
);

router.delete(
  "/:id",
  auth, roles(ROLES.ADMIN),
  deleteTimetable
);



export default router;