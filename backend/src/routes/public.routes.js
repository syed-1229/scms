import express from "express";
import { body } from "express-validator";

import Course from "../models/Course.js";
import Department from "../models/Department.js";
import Faculty from "../models/Faculty.js";
import Student from "../models/Student.js";
import Subject from "../models/Subject.js";

import collegeConfig from "../config/college.js";
import optionalAuth from "../middleware/optionalAuth.js";
import validate from "../middleware/validate.js";
import asyncHandler from "../utils/asyncHandler.js";

import chatbotService from "../services/chatbot.service.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Public Routes (no login required)
|--------------------------------------------------------------------------
*/

// Institution details + aggregate counts for the public website
router.get(
  "/info",
  asyncHandler(async (req, res) => {
    const [departments, courses, subjects, faculty, students] = await Promise.all([
      Department.find().select("departmentCode departmentName description").sort({ departmentName: 1 }).lean(),
      Course.countDocuments(),
      Subject.countDocuments(),
      Faculty.countDocuments(),
      Student.countDocuments(),
    ]);

    res.status(200).json({
      success: true,
      data: {
        college: collegeConfig,
        departments: departments.map(({ _id, ...dept }) => ({ id: _id, ...dept })),
        stats: {
          departments: departments.length,
          courses,
          subjects,
          faculty,
          students,
        },
      },
    });
  })
);

// Help chatbot — works for visitors and logged-in users alike
router.get(
  "/chatbot",
  optionalAuth,
  (req, res) => {
    res.status(200).json({
      success: true,
      data: { suggestions: chatbotService.getSuggestions(req.user) },
    });
  }
);

router.post(
  "/chatbot",
  optionalAuth,
  body("message")
    .isString()
    .trim()
    .notEmpty()
    .withMessage("Message is required.")
    .isLength({ max: 500 })
    .withMessage("Message is too long."),
  validate,
  asyncHandler(async (req, res) => {
    const data = await chatbotService.reply(req.body.message, req.user);

    res.status(200).json({ success: true, data });
  })
);

export default router;
