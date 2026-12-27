import { Router } from "express";

import {
  createExamResult,
  getExamResults,
  getExamResultById,
  updateExamResult,
  deleteExamResult,
} from "../controllers/examResult.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import ROLES from "../constants/roles.js";




const router = Router();



/*
|--------------------------------------------------------------------------
| Exam Result Routes
|--------------------------------------------------------------------------
*/


// Create Result
router.post(
  "/",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  createExamResult
);



// Get All Results
router.get(
  "/",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  getExamResults
);



// Get Result By ID
router.get(
  "/:id",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  getExamResultById
);



// Update Result
router.put(
  "/:id",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  updateExamResult
);



// Delete Result
router.delete(
  "/:id",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  deleteExamResult
);



export default router;