import asyncHandler from "../utils/asyncHandler.js";

import * as examService from "../services/exam/exam.service.js";
import { resolveExamScope } from "../services/exam/exam.access.js";

import STATUS from "../constants/status.js";



/*
|--------------------------------------------------------------------------
| Create Exam
|--------------------------------------------------------------------------
*/

const createExam = asyncHandler(
  async (req, res) => {

    const exam =
      await examService.create(
        req.body
      );


    res.status(201).json({

      success: true,

      message:
        "Exam created successfully.",

      data: exam,

    });

  }
);



/*
|--------------------------------------------------------------------------
| Get All Exams
|--------------------------------------------------------------------------
*/

const getExams = asyncHandler(
  async (req, res) => {


    const scope = await resolveExamScope(req.user);

    const result =
      await examService.list(
        req.query,
        scope
      );


    res.status(200).json({

      success: true,

      message:
        "Exams fetched successfully.",

      data: result,

    });


  }
);



/*
|--------------------------------------------------------------------------
| Get Exam By ID
|--------------------------------------------------------------------------
*/

const getExamById = asyncHandler(
  async (req, res) => {


    const scope = await resolveExamScope(req.user);

    const exam =
      await examService.get(
        req.params.id,
        scope
      );


    res.status(200).json({

      success: true,

      message:
        "Exam fetched successfully.",

      data: exam,

    });


  }
);



/*
|--------------------------------------------------------------------------
| Update Exam
|--------------------------------------------------------------------------
*/

const updateExam = asyncHandler(
  async (req, res) => {


    const exam =
      await examService.update(
        req.params.id,
        req.body
      );


    res.status(200).json({

      success: true,

      message:
        "Exam updated successfully.",

      data: exam,

    });


  }
);



/*
|--------------------------------------------------------------------------
| Delete Exam
|--------------------------------------------------------------------------
*/

const deleteExam = asyncHandler(
  async (req, res) => {


    await examService.remove(
      req.params.id
    );


    res.status(200).json({

      success: true,

      message:
        "Exam deleted successfully.",

    });


  }
);



export {
  createExam,
  getExams,
  getExamById,
  updateExam,
  deleteExam,
};