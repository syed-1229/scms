import Exam from "../../models/Exam.js";
import Timetable from "../../models/Timetable.js";

import ApiError from "../../utils/ApiError.js";
import ROLES from "../../constants/roles.js";
import { requireFaculty } from "../../helpers/currentProfile.js";

/*
|--------------------------------------------------------------------------
| Exam Scope
|--------------------------------------------------------------------------
| Admins see every exam (scope = null). Faculty see exams they are assigned
| to, plus exams for any subject they teach according to the timetable.
*/

const resolveExamScope = async (authUser) => {
  if (authUser?.role === ROLES.ADMIN) {
    return null;
  }

  if (authUser?.role !== ROLES.FACULTY) {
    throw new ApiError(403, "You do not have permission to access this resource.");
  }

  const faculty = await requireFaculty(authUser);
  const subjectIds = await Timetable.distinct("subject", { faculty: faculty._id });

  return { facultyId: faculty._id, subjectIds };
};

const examScopeFilter = (scope) =>
  scope
    ? { $or: [{ faculty: scope.facultyId }, { subject: { $in: scope.subjectIds } }] }
    : {};

const isExamInScope = (exam, scope) => {
  if (!scope) return true;

  const id = (value) => String(value?._id || value);

  return (
    id(exam.faculty) === id(scope.facultyId) ||
    scope.subjectIds.some((subjectId) => id(subjectId) === id(exam.subject))
  );
};

// 404 rather than 403 so faculty can't probe for other subjects' exams
const assertExamInScope = (exam, scope) => {
  if (!isExamInScope(exam, scope)) {
    throw new ApiError(404, "Exam not found.");
  }
};

const scopedExamIds = (scope) => Exam.distinct("_id", examScopeFilter(scope));

export {
  resolveExamScope,
  examScopeFilter,
  isExamInScope,
  assertExamInScope,
  scopedExamIds,
};
