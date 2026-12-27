import { Router } from "express";

import {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
} from "../controllers/exam.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import ROLES from "../constants/roles.js";




const router = Router();



/*
|--------------------------------------------------------------------------
| Exam Routes
|--------------------------------------------------------------------------
*/


// Create Exam
router.post(
  "/",
  auth, roles(ROLES.ADMIN),
  createExam
);


// Get All Exams
router.get(
  "/",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  getExams
);


// Get Exam By ID
router.get(
  "/:id",
  auth, roles(ROLES.ADMIN, ROLES.FACULTY),
  getExamById
);


// Update Exam
router.put(
  "/:id",
  auth, roles(ROLES.ADMIN),
  updateExam
);


// Delete Exam
router.delete(
  "/:id",
  auth, roles(ROLES.ADMIN),
  deleteExam
);



export default router;