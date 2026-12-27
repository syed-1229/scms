import { body } from "express-validator";

import STATUS from "../constants/status.js";
import GENDER from "../constants/gender.js";

/*
|--------------------------------------------------------------------------
| Create Faculty Validation
|--------------------------------------------------------------------------
*/

const createFacultyValidator = [
  body("department")
    .notEmpty()
    .withMessage("Department is required.")
    .isMongoId()
    .withMessage("Invalid Department."),

  body("employeeId")
    .trim()
    .notEmpty()
    .withMessage("Employee ID is required.")
    .isLength({ min: 3, max: 20 })
    .withMessage("Employee ID must be between 3 and 20 characters."),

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

  body("qualification")
    .trim()
    .notEmpty()
    .withMessage("Qualification is required.")
    .isLength({ min: 2, max: 100 })
    .withMessage("Qualification must be between 2 and 100 characters."),

  body("specialization")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("Specialization cannot exceed 100 characters."),

  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience cannot be negative."),

  body("joiningDate")
    .notEmpty()
    .withMessage("Joining date is required.")
    .isISO8601()
    .withMessage("Invalid joining date."),

  body("salary")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Salary cannot be negative."),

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
| Update Faculty Validation
|--------------------------------------------------------------------------
*/

const updateFacultyValidator = [
  body("department")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Department."),

  body("employeeId")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage("Employee ID must be between 3 and 20 characters."),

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

  body("qualification")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Qualification must be between 2 and 100 characters."),

  body("specialization")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("Specialization cannot exceed 100 characters."),

  body("experience")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Experience cannot be negative."),

  body("joiningDate")
    .optional()
    .isISO8601()
    .withMessage("Invalid joining date."),

  body("salary")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Salary cannot be negative."),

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
  createFacultyValidator,
  updateFacultyValidator,
};