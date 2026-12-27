import { body } from "express-validator";

import ATTENDANCE_STATUS from "../constants/attendanceStatus.js";

/*
|--------------------------------------------------------------------------
| Create Attendance Validation
|--------------------------------------------------------------------------
*/

const createAttendanceValidator = [
  body("department")
    .notEmpty()
    .withMessage("Department is required.")
    .isMongoId()
    .withMessage("Invalid Department."),

  body("course")
    .notEmpty()
    .withMessage("Course is required.")
    .isMongoId()
    .withMessage("Invalid Course."),

  body("subject")
    .notEmpty()
    .withMessage("Subject is required.")
    .isMongoId()
    .withMessage("Invalid Subject."),

  body("faculty")
    .notEmpty()
    .withMessage("Faculty is required.")
    .isMongoId()
    .withMessage("Invalid Faculty."),

  body("semester")
    .notEmpty()
    .withMessage("Semester is required.")
    .isInt({ min: 1 })
    .withMessage("Semester must be greater than zero."),

  body("attendanceDate")
    .notEmpty()
    .withMessage("Attendance date is required.")
    .isISO8601()
    .withMessage("Invalid attendance date."),

  body("remarks")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Remarks cannot exceed 500 characters."),

  body("records")
    .isArray({ min: 1 })
    .withMessage("At least one attendance record is required."),

  body("records.*.student")
    .notEmpty()
    .withMessage("Student is required.")
    .isMongoId()
    .withMessage("Invalid Student."),

  body("records.*.status")
    .notEmpty()
    .withMessage("Attendance status is required.")
    .isIn(Object.values(ATTENDANCE_STATUS))
    .withMessage("Invalid attendance status."),

  body("records.*.remarks")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 300 })
    .withMessage("Student remarks cannot exceed 300 characters."),
];

/*
|--------------------------------------------------------------------------
| Update Attendance Validation
|--------------------------------------------------------------------------
|
| For now, we'll keep updates simple by allowing only remarks
| and student statuses to be modified. Session details such as
| subject, faculty, course, and date should remain immutable.
|--------------------------------------------------------------------------
*/

const updateAttendanceValidator = [
  body("remarks")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Remarks cannot exceed 500 characters."),

  body("records")
    .isArray({ min: 1 })
    .withMessage("At least one attendance record is required."),

  body("records.*.student")
    .notEmpty()
    .withMessage("Student is required.")
    .isMongoId()
    .withMessage("Invalid Student."),

  body("records.*.status")
    .notEmpty()
    .withMessage("Attendance status is required.")
    .isIn(Object.values(ATTENDANCE_STATUS))
    .withMessage("Invalid attendance status."),

  body("records.*.remarks")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 300 })
    .withMessage("Student remarks cannot exceed 300 characters."),
];

export {
  createAttendanceValidator,
  updateAttendanceValidator,
};