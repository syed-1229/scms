import ApiError from "../../utils/ApiError.js";
import ROLES from "../../constants/roles.js";
import { requireFaculty } from "../../helpers/currentProfile.js";

/*
|--------------------------------------------------------------------------
| Resolve Faculty Scope
|--------------------------------------------------------------------------
| Admins see everything (returns null). Faculty users are restricted to
| their own Faculty record, matched by linked user or account email.
*/

const resolveFacultyScope = async (authUser) => {
  if (authUser?.role === ROLES.ADMIN) {
    return null;
  }

  if (authUser?.role !== ROLES.FACULTY) {
    throw new ApiError(403, "You do not have permission to access this resource.");
  }

  const faculty = await requireFaculty(authUser);

  return String(faculty._id);
};

/*
|--------------------------------------------------------------------------
| Assert Faculty Owns Attendance
|--------------------------------------------------------------------------
*/

const assertOwnership = (attendance, facultyId) => {
  if (!facultyId) return;

  const ownerId = String(attendance.faculty?._id || attendance.faculty);

  if (ownerId !== facultyId) {
    throw new ApiError(404, "Attendance not found.");
  }
};

export { resolveFacultyScope, assertOwnership };
