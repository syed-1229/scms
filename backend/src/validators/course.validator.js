import {
  requiredObjectId,
  requiredString,
  requiredNumber,
  optionalObjectId,
  optionalString,
  optionalNumber,
} from "../helpers/validator.helper.js";

const createCourseValidator = [
  requiredObjectId("department", "Department"),
  requiredString("courseCode", "Course Code"),
  requiredString("courseName", "Course Name"),
  requiredNumber("duration", "Duration"),
  requiredNumber("semesterCount", "Semester Count"),
];

const updateCourseValidator = [
  optionalObjectId("department", "Department"),
  optionalString("courseCode", "Course Code"),
  optionalString("courseName", "Course Name"),
  optionalNumber("duration", "Duration"),
  optionalNumber("semesterCount", "Semester Count"),
];

export {
  createCourseValidator,
  updateCourseValidator,
};