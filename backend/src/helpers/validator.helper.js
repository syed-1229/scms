import { body } from "express-validator";

/*
|--------------------------------------------------------------------------
| String Validators
|--------------------------------------------------------------------------
*/

export const requiredString = (field, label) =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is required.`);

export const optionalString = (field) =>
  body(field)
    .optional()
    .trim();

/*
|--------------------------------------------------------------------------
| Email Validators
|--------------------------------------------------------------------------
*/

export const requiredEmail = (field, label) =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isEmail()
    .withMessage(`Invalid ${label}.`)
    .normalizeEmail();

export const optionalEmail = (field, label) =>
  body(field)
    .optional()
    .trim()
    .isEmail()
    .withMessage(`Invalid ${label}.`)
    .normalizeEmail();

/*
|--------------------------------------------------------------------------
| Password Validators
|--------------------------------------------------------------------------
*/

export const requiredPassword = (
  field = "password",
  min = 6
) =>
  body(field)
    .notEmpty()
    .withMessage("Password is required.")
    .isLength({ min })
    .withMessage(`Password must be at least ${min} characters.`);

export const optionalPassword = (
  field = "password",
  min = 6
) =>
  body(field)
    .optional()
    .isLength({ min })
    .withMessage(`Password must be at least ${min} characters.`);

/*
|--------------------------------------------------------------------------
| Number Validators
|--------------------------------------------------------------------------
*/

export const requiredNumber = (
  field,
  label,
  min = 1
) =>
  body(field)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isInt({ min })
    .withMessage(`${label} must be greater than or equal to ${min}.`);

export const optionalNumber = (
  field,
  label,
  min = 1
) =>
  body(field)
    .optional()
    .isInt({ min })
    .withMessage(`${label} must be greater than or equal to ${min}.`);

/*
|--------------------------------------------------------------------------
| Mongo ObjectId Validators
|--------------------------------------------------------------------------
*/

export const requiredObjectId = (
  field,
  label
) =>
  body(field)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isMongoId()
    .withMessage(`Invalid ${label}.`);

export const optionalObjectId = (
  field,
  label
) =>
  body(field)
    .optional()
    .isMongoId()
    .withMessage(`Invalid ${label}.`);

/*
|--------------------------------------------------------------------------
| Enum Validators
|--------------------------------------------------------------------------
*/

export const requiredEnum = (
  field,
  values,
  label
) =>
  body(field)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isIn(values)
    .withMessage(
      `${label} must be one of: ${values.join(", ")}`
    );

export const optionalEnum = (
  field,
  values,
  label
) =>
  body(field)
    .optional()
    .isIn(values)
    .withMessage(
      `${label} must be one of: ${values.join(", ")}`
    );

/*
|--------------------------------------------------------------------------
| Boolean Validators
|--------------------------------------------------------------------------
*/

export const requiredBoolean = (
  field,
  label
) =>
  body(field)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isBoolean()
    .withMessage(`${label} must be true or false.`);

export const optionalBoolean = (
  field,
  label
) =>
  body(field)
    .optional()
    .isBoolean()
    .withMessage(`${label} must be true or false.`);

/*
|--------------------------------------------------------------------------
| Date Validators
|--------------------------------------------------------------------------
*/

export const requiredDate = (
  field,
  label
) =>
  body(field)
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isISO8601()
    .withMessage(`Invalid ${label}.`);

export const optionalDate = (
  field,
  label
) =>
  body(field)
    .optional()
    .isISO8601()
    .withMessage(`Invalid ${label}.`);

/*
|--------------------------------------------------------------------------
| Phone Validator
|--------------------------------------------------------------------------
*/

export const requiredPhone = (
  field,
  label
) =>
  body(field)
    .trim()
    .notEmpty()
    .withMessage(`${label} is required.`)
    .isLength({ min: 10, max: 15 })
    .withMessage(`Invalid ${label}.`);

export const optionalPhone = (
  field,
  label
) =>
  body(field)
    .optional()
    .trim()
    .isLength({ min: 10, max: 15 })
    .withMessage(`Invalid ${label}.`);