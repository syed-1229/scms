import asyncHandler from "../utils/asyncHandler.js";

import * as timetableService
from "../services/timetable/timetable.service.js";



const createTimetable = asyncHandler(

  async (req, res) => {

    const timetable =
      await timetableService.create(
        req.body
      );

    res.status(201).json({

      success: true,

      message:
        "Timetable created successfully.",

      data: timetable,

    });

  }

);



const getTimetables = asyncHandler(

  async (req, res) => {

    const timetable =
      await timetableService.list(
        req.query
      );

    res.status(200).json({

      success: true,

      message:
        "Timetables fetched successfully.",

      data: timetable,

    });

  }

);



const getTimetableById = asyncHandler(

  async (req, res) => {

    const timetable =
      await timetableService.get(
        req.params.id
      );

    res.status(200).json({

      success: true,

      message:
        "Timetable fetched successfully.",

      data: timetable,

    });

  }

);



const updateTimetable = asyncHandler(

  async (req, res) => {

    const timetable =
      await timetableService.update(

        req.params.id,

        req.body

      );

    res.status(200).json({

      success: true,

      message:
        "Timetable updated successfully.",

      data: timetable,

    });

  }

);



const deleteTimetable = asyncHandler(

  async (req, res) => {

    await timetableService.remove(
      req.params.id
    );

    res.status(200).json({

      success: true,

      message:
        "Timetable deleted successfully.",

    });

  }

);



export {

  createTimetable,

  getTimetables,

  getTimetableById,

  updateTimetable,

  deleteTimetable,

};