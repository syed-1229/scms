import Timetable from "../../models/Timetable.js";

import ApiError from "../../utils/ApiError.js";

import validateTimetable from "./timetable.validation.js";



const updateTimetable = async (

  timetableId,

  timetableData

) => {

  const timetable =
    await Timetable.findById(
      timetableId
    );

  if (!timetable) {

    throw new ApiError(
      404,
      "Timetable not found."
    );

  }

  await validateTimetable({

    department:
      timetableData.department ??
      timetable.department,

    course:
      timetableData.course ??
      timetable.course,

    semester:
      timetableData.semester ??
      timetable.semester,

    subject:
      timetableData.subject ??
      timetable.subject,

    faculty:
      timetableData.faculty ??
      timetable.faculty,

    day:
      timetableData.day ??
      timetable.day,

    startTime:
      timetableData.startTime ??
      timetable.startTime,

    endTime:
      timetableData.endTime ??
      timetable.endTime,

    roomNumber:
      timetableData.roomNumber ??
      timetable.roomNumber,

    ignoreTimetableId:
      timetableId,

  });

  Object.assign(
    timetable,
    timetableData
  );

  await timetable.save();

  return timetable;

};

export default updateTimetable;