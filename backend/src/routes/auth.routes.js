import express from "express";

import authController from "../controllers/auth.controller.js";
import auth from "../middleware/auth.js";
import validate from "../middleware/validate.js";

import {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
} from "../validators/auth.validator.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/register",
  registerValidator,
  validate,
  authController.register
);

router.post(
  "/login",
  loginValidator,
  validate,
  authController.login
);

router.post(
  "/forgot-password",
  forgotPasswordValidator,
  validate,
  authController.forgotPassword
);

router.post(
  "/reset-password",
  resetPasswordValidator,
  validate,
  authController.resetPassword
);

/*
|--------------------------------------------------------------------------
| Protected Routes
|--------------------------------------------------------------------------
*/

router.post(
  "/logout",
  auth,
  authController.logout
);

router.get(
  "/profile",
  auth,
  authController.getProfile
);

router.put(
  "/change-password",
  auth,
  authController.changePassword
);

export default router;