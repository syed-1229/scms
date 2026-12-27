import Faculty from "../models/Faculty.js";
import Student from "../models/Student.js";
import User from "../models/User.js";

import ApiError from "../utils/ApiError.js";

/*
|--------------------------------------------------------------------------
| Find Profile For Logged In User
|--------------------------------------------------------------------------
| Student / Faculty records are matched to the login account either by the
| linked `user` field or by the account email.
*/

const findProfile = async (model, authUser) => {
  const user = await User.findById(authUser.id).select("email").lean();

  return model.findOne({
    $or: [
      { user: authUser.id },
      ...(user?.email ? [{ email: user.email.toLowerCase() }] : []),
    ],
  });
};

const findStudentForUser = (authUser) => findProfile(Student, authUser);

const findFacultyForUser = (authUser) => findProfile(Faculty, authUser);

/*
|--------------------------------------------------------------------------
| Require Profile (throws when missing)
|--------------------------------------------------------------------------
*/

const requireStudent = async (authUser) => {
  const student = await findStudentForUser(authUser);

  if (!student) {
    throw new ApiError(404, "No student record is linked to your account.");
  }

  return student;
};

const requireFaculty = async (authUser) => {
  const faculty = await findFacultyForUser(authUser);

  if (!faculty) {
    throw new ApiError(403, "No faculty record is linked to your account.");
  }

  return faculty;
};

export {
  findStudentForUser,
  findFacultyForUser,
  requireStudent,
  requireFaculty,
};
