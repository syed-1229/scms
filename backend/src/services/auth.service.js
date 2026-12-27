import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";

/*
|--------------------------------------------------------------------------
| Register User
|--------------------------------------------------------------------------
*/

const register = async (userData) => {
  const { firstName, lastName, email, password, role } = userData;

  // Check if email already exists
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "Email already exists.");
  }

  // Create user
  const user = await User.create({
    firstName,
    lastName,
    email,
    password,
    role,
  });

  return user.toSafeObject();
};

/*
|--------------------------------------------------------------------------
| Login User
|--------------------------------------------------------------------------
*/

const login = async (loginData) => {
  const { email, password } = loginData;

  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const accessToken = user.generateAccessToken();

  user.lastLogin = new Date();

  await user.save();

  return {
    accessToken,
    user: user.toSafeObject(),
  };
};

/*
|--------------------------------------------------------------------------
| Logout User
|--------------------------------------------------------------------------
*/

const logout = async () => {
  return {
    message: "Logged out successfully.",
  };
};

/*
|--------------------------------------------------------------------------
| Get Logged In User
|--------------------------------------------------------------------------
*/

const getProfile = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user.toSafeObject();
};

/*
|--------------------------------------------------------------------------
| Change Password
|--------------------------------------------------------------------------
*/

const changePassword = async (
  userId,
  currentPassword,
  newPassword
) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const isPasswordValid = await user.comparePassword(currentPassword);

  if (!isPasswordValid) {
    throw new ApiError(400, "Current password is incorrect.");
  }

  user.password = newPassword;

  await user.save();

  return {
    message: "Password changed successfully.",
  };
};

/*
|--------------------------------------------------------------------------
| Forgot Password
|--------------------------------------------------------------------------
*/

const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  // TODO: Generate reset token and send email

  return {
    message: "Password reset instructions sent successfully.",
  };
};

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/

const resetPassword = async () => {
  // TODO: Implement reset password

  return {
    message: "Reset password functionality will be implemented later.",
  };
};

const authService = {
  register,
  login,
  logout,
  getProfile,
  changePassword,
  forgotPassword,
  resetPassword,
};

export default authService;