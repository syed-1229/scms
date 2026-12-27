import { body } from "express-validator";

import STATUS from "../constants/status.js";

/*
|--------------------------------------------------------------------------
| Create Department Validation
|--------------------------------------------------------------------------
*/

const createDepartmentValidator = [
  body("departmentCode")
    .trim()
    .notEmpty()
    .withMessage("Department code is required.")
    .isLength({ min: 2, max: 10 })
    .withMessage("Department code must be between 2 and 10 characters."),

  body("departmentName")
    .trim()
    .notEmpty()
    .withMessage("Department name is required.")
    .isLength({ min: 3, max: 100 })
    .withMessage("Department name must be between 3 and 100 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),

  body("email")
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),

  body("phone")
    .optional({ checkFalsy: true })
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid phone number."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

/*
|--------------------------------------------------------------------------
| Update Department Validation
|--------------------------------------------------------------------------
*/

const updateDepartmentValidator = [
  body("departmentCode")
    .optional()
    .trim()
    .isLength({ min: 2, max: 10 })
    .withMessage("Department code must be between 2 and 10 characters."),

  body("departmentName")
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage("Department name must be between 3 and 100 characters."),

  body("description")
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters."),

  body("email")
    .optional({ checkFalsy: true })
    .isEmail()
    .withMessage("Please provide a valid email address.")
    .normalizeEmail(),

  body("phone")
    .optional({ checkFalsy: true })
    .isMobilePhone("en-IN")
    .withMessage("Please provide a valid phone number."),

  body("status")
    .optional()
    .isIn(Object.values(STATUS))
    .withMessage("Invalid status."),
];

export {
  createDepartmentValidator,
  updateDepartmentValidator,
};