import { body } from "express-validator";

import STATUS from "../constants/status.js";
import GENDER from "../constants/gender.js";

/*
|--------------------------------------------------------------------------
| Create Student Validation
|--------------------------------------------------------------------------
*/

const createStudentValidator = [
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

  body("studentId")
    .trim()
    .notEmpty()
    .withMessage("Student ID is required.")
    .isLength({ min: 3, max: 20 })
    .withMessage("Student ID must be between 3 and 20 characters."),

  body("firstName")
    .trim()
    .notEmpty()
    .withMessage("First name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters."),

  body("lastName")
    .trim()
    .notEmpty()
    .withMessage("Last name is required.")
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters."),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),

  body("phone")
    .trim()
    .notEmpty()
    .withMessage("Phone number is required.")
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid phone number."),

  body("gender")
    .notEmpty()
    .withMessage("Gender is required.")
    .isIn(Object.values(GENDER))
    .withMessage("Invalid gender."),

  body("dateOfBirth")
    .notEmpty()
    .withMessage("Date of birth is required.")
    .isISO8601()
    .withMessage("Invalid date of birth."),

  body("admissionDate")
    .notEmpty()
    .withMessage("Admission date is required.")
    .isISO8601()
    .withMessage("Invalid admission date."),

  body("semester")
    .notEmpty()
    .withMessage("Semester is required.")
    .isInt({ min: 1 })
    .withMessage("Semester must be greater than zero."),

  body("guardianName")
    .trim()
    .notEmpty()
    .withMessage("Guardian name is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Guardian name must be between 2 and 100 characters."),

  body("guardianPhone")
    .trim()
    .notEmpty()
    .withMessage("Guardian phone is required.")
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid guardian phone number."),

  body("address")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Address cannot exceed 500 characters."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

/*
|--------------------------------------------------------------------------
| Update Student Validation
|--------------------------------------------------------------------------
*/

const updateStudentValidator = [
  body("department")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Department."),

  body("course")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Course."),

  body("studentId")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage("Student ID must be between 3 and 20 characters."),

  body("firstName")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("First name must be between 2 and 50 characters."),

  body("lastName")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Last name must be between 2 and 50 characters."),

  body("email")
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),

  body("phone")
    .optional({ checkFalsy: true })
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid phone number."),

  body("gender")
    .optional()
    .isIn(Object.values(GENDER))
    .withMessage("Invalid gender."),

  body("dateOfBirth")
    .optional()
    .isISO8601()
    .withMessage("Invalid date of birth."),

  body("admissionDate")
    .optional()
    .isISO8601()
    .withMessage("Invalid admission date."),

  body("semester")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Semester must be greater than zero."),

  body("guardianName")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Guardian name must be between 2 and 100 characters."),

  body("guardianPhone")
    .optional({ checkFalsy: true })
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid guardian phone number."),

  body("address")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Address cannot exceed 500 characters."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

export {
  createStudentValidator,
  updateStudentValidator,
};