import asyncHandler from "../utils/asyncHandler.js";

import * as examResultService from "../services/exam-result/examResult.service.js";
import { resolveExamScope } from "../services/exam/exam.access.js";



/*
|--------------------------------------------------------------------------
| Create Exam Result
|--------------------------------------------------------------------------
*/

const createExamResult = asyncHandler(
  async (req, res) => {

    const scope = await resolveExamScope(req.user);


    const result =
      await examResultService.create(
        req.body,
        scope
      );



    res.status(201).json({

      success: true,

      message:
        "Exam result created successfully.",

      data: result,

    });


  }
);




/*
|--------------------------------------------------------------------------
| Get All Results
|--------------------------------------------------------------------------
*/

const getExamResults = asyncHandler(
  async (req, res) => {

    const scope = await resolveExamScope(req.user);


    const result =
      await examResultService.list(
        req.query,
        scope
      );



    res.status(200).json({

      success: true,

      message:
        "Exam results fetched successfully.",

      data: result,

    });


  }
);




/*
|--------------------------------------------------------------------------
| Get Result By ID
|--------------------------------------------------------------------------
*/

const getExamResultById = asyncHandler(
  async (req, res) => {

    const scope = await resolveExamScope(req.user);


    const result =
      await examResultService.get(
        req.params.id,
        scope
      );



    res.status(200).json({

      success: true,

      message:
        "Exam result fetched successfully.",

      data: result,

    });


  }
);




/*
|--------------------------------------------------------------------------
| Update Result
|--------------------------------------------------------------------------
*/

const updateExamResult = asyncHandler(
  async (req, res) => {

    const scope = await resolveExamScope(req.user);


    const result =
      await examResultService.update(

        req.params.id,

        req.body,
        scope

      );



    res.status(200).json({

      success: true,

      message:
        "Exam result updated successfully.",

      data: result,

    });


  }
);




/*
|--------------------------------------------------------------------------
| Delete Result
|--------------------------------------------------------------------------
*/

const deleteExamResult = asyncHandler(
  async (req, res) => {

    const scope = await resolveExamScope(req.user);


    await examResultService.remove(
      req.params.id,
        scope
    );



    res.status(200).json({

      success: true,

      message:
        "Exam result deleted successfully.",

    });


  }
);



export {
  createExamResult,
  getExamResults,
  getExamResultById,
  updateExamResult,
  deleteExamResult,
};