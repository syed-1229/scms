import express from "express";
import { body } from "express-validator";

import meController from "../controllers/me.controller.js";

import auth from "../middleware/auth.js";
import roles from "../middleware/roles.js";
import validate from "../middleware/validate.js";

import ROLES from "../constants/roles.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Self-Service Routes ("me")
|--------------------------------------------------------------------------
| Data is always resolved from the token — never from a client-supplied
| student id — so users can only reach their own records.
*/

router.use(auth);

router.get(
  "/profile",
  roles(ROLES.STUDENT, ROLES.FACULTY),
  meController.getProfile
);

const studentOnly = roles(ROLES.STUDENT);

router.get("/attendance", studentOnly, meController.getAttendance);
router.get("/results", studentOnly, meController.getResults);
router.get("/fees", studentOnly, meController.getFees);
router.get("/report", studentOnly, meController.getReport);
router.get("/report/pdf", studentOnly, meController.downloadReport);

router.post(
  "/fees/:feeId/payments",
  studentOnly,
  body("amount").isFloat({ gt: 0 }).withMessage("Amount must be greater than 0."),
  body("paymentMode").isIn(["CASH", "UPI"]).withMessage("Payment mode must be CASH or UPI."),
  body("remarks").optional().isString().isLength({ max: 300 }),
  validate,
  meController.createPayment
);

router.post(
  "/fees/:feeId/payments/:paymentId/confirm",
  studentOnly,
  body("transactionId").trim().notEmpty().withMessage("Transaction ID is required."),
  validate,
  meController.confirmPayment
);

router.post(
  "/fees/:feeId/payments/:paymentId/cancel",
  studentOnly,
  meController.cancelMyPayment
);

export default router;
