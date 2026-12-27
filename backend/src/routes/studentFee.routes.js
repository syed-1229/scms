import { Router } from "express";

import {

  createStudentFee,

  getStudentFees,

  getStudentFeeById,

  updateStudentFee,

  deleteStudentFee,

  verifyStudentFeePayment,

} from "../controllers/studentFee.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import ROLES from "../constants/roles.js";




const router = Router();



/*
|--------------------------------------------------------------------------
| Student Fee Routes
|--------------------------------------------------------------------------
*/


// Create Student Fee
router.post(

  "/",
  auth, roles(ROLES.ADMIN),

  createStudentFee

);



// Get All Student Fees
router.get(

  "/",
  auth, roles(ROLES.ADMIN),

  getStudentFees

);



// Get Student Fee By ID
router.get(

  "/:id",
  auth, roles(ROLES.ADMIN),

  getStudentFeeById

);



// Update Student Fee
router.put(

  "/:id",
  auth, roles(ROLES.ADMIN),

  updateStudentFee

);



// Delete Student Fee
router.delete(

  "/:id",
  auth, roles(ROLES.ADMIN),

  deleteStudentFee

);




// Approve / Reject A Student-Submitted Payment
router.patch(

  "/:id/payments/:paymentId",
  auth, roles(ROLES.ADMIN),

  verifyStudentFeePayment

);



export default router;