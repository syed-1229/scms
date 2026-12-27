import { Router } from "express";

import {

  createFeeStructure,

  getFeeStructures,

  getFeeStructureById,

  updateFeeStructure,

  deleteFeeStructure,

} from "../controllers/feeStructure.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import ROLES from "../constants/roles.js";




const router = Router();



/*
|--------------------------------------------------------------------------
| Fee Structure Routes
|--------------------------------------------------------------------------
*/


// Create
router.post(

  "/",
  auth, roles(ROLES.ADMIN),

  createFeeStructure

);



// Get All
router.get(

  "/",
  auth,

  getFeeStructures

);



// Get By ID
router.get(

  "/:id",
  auth,

  getFeeStructureById

);



// Update
router.put(

  "/:id",
  auth, roles(ROLES.ADMIN),

  updateFeeStructure

);



// Delete
router.delete(

  "/:id",
  auth, roles(ROLES.ADMIN),

  deleteFeeStructure

);



export default router;