import { body } from "express-validator";

import STATUS from "../constants/status.js";

/*
|--------------------------------------------------------------------------
| Create Subject Validation
|--------------------------------------------------------------------------
*/

const createSubjectValidator = [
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

  body("subjectCode")
    .trim()
    .notEmpty()
    .withMessage("Subject code is required.")
    .isLength({ min: 2, max: 20 })
    .withMessage("Subject code must be between 2 and 20 characters."),

  body("subjectName")
    .trim()
    .notEmpty()
    .withMessage("Subject name is required.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Subject name must be between 3 and 100 characters."),

  body("semester")
    .notEmpty()
    .withMessage("Semester is required.")
    .isInt({ min: 1 })
    .withMessage("Semester must be greater than 0."),

  body("credits")
    .notEmpty()
    .withMessage("Credits are required.")
    .isInt({ min: 1 })
    .withMessage("Credits must be greater than 0."),

  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

/*
|--------------------------------------------------------------------------
| Update Subject Validation
|--------------------------------------------------------------------------
*/

const updateSubjectValidator = [
  body("department")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Department."),

  body("course")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid Course."),

  body("subjectCode")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 2, max: 20 })
    .withMessage("Subject code must be between 2 and 20 characters."),

  body("subjectName")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Subject name must be between 3 and 100 characters."),

  body("semester")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Semester must be greater than 0."),

  body("credits")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Credits must be greater than 0."),

  body("description")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

export {
  createSubjectValidator,
  updateSubjectValidator,
};