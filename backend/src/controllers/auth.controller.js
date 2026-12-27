import authService from "../services/auth.service.js";

import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

/*
|--------------------------------------------------------------------------
| Register User
|--------------------------------------------------------------------------
*/

const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      true,
      "User registered successfully.",
      user
    )
  );
});

/*
|--------------------------------------------------------------------------
| Login User
|--------------------------------------------------------------------------
*/

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Login successful.",
      result
    )
  );
});

/*
|--------------------------------------------------------------------------
| Logout User
|--------------------------------------------------------------------------
*/

const logout = asyncHandler(async (req, res) => {
  const result = await authService.logout();

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

/*
|--------------------------------------------------------------------------
| Get Profile
|--------------------------------------------------------------------------
*/

const getProfile = asyncHandler(async (req, res) => {
  const user = await authService.getProfile(req.user.id);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      "Profile fetched successfully.",
      user
    )
  );
});

/*
|--------------------------------------------------------------------------
| Change Password
|--------------------------------------------------------------------------
*/

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  const result = await authService.changePassword(
    req.user.id,
    currentPassword,
    newPassword
  );

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

/*
|--------------------------------------------------------------------------
| Forgot Password
|--------------------------------------------------------------------------
*/

const forgotPassword = asyncHandler(async (req, res) => {
  const result = await authService.forgotPassword(req.body.email);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/

const resetPassword = asyncHandler(async (req, res) => {
  const result = await authService.resetPassword(req.body);

  return res.status(200).json(
    new ApiResponse(
      200,
      true,
      result.message
    )
  );
});

const authController = {
  register,
  login,
  logout,
  getProfile,
  changePassword,
  forgotPassword,
  resetPassword,
};

export default authController;