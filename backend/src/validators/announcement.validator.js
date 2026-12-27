import { body } from "express-validator";

/*
|--------------------------------------------------------------------------
| Announcement Validation
|--------------------------------------------------------------------------
*/

const announcementValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters."),

  body("content")
    .trim()
    .notEmpty()
    .withMessage("Content is required.")
    .isLength({ max: 5000 })
    .withMessage("Content cannot exceed 5000 characters."),

  body("announcementDate")
    .optional({ checkFalsy: true })
    .isISO8601()
    .withMessage("Please provide a valid date."),
];

export { announcementValidator };
