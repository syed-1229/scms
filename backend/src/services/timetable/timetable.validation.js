import Department from "../../models/Department.js";
import Course from "../../models/Course.js";
import Subject from "../../models/Subject.js";
import Faculty from "../../models/Faculty.js";
import Timetable from "../../models/Timetable.js";

import ApiError from "../../utils/ApiError.js";

const validateTimetable = async ({
  department,
  course,
  subject,
  faculty,
  semester,
  day,
  startTime,
  endTime,
  roomNumber,
  ignoreTimetableId,
}) => {
  const departmentExists =
    await Department.findById(department);

  if (!departmentExists) {
    throw new ApiError(404, "Department not found.");
  }

  const courseExists =
    await Course.findById(course);

  if (!courseExists) {
    throw new ApiError(404, "Course not found.");
  }

  const subjectExists =
    await Subject.findById(subject);

  if (!subjectExists) {
    throw new ApiError(404, "Subject not found.");
  }

  const facultyExists =
    await Faculty.findById(faculty);

  if (!facultyExists) {
    throw new ApiError(404, "Faculty not found.");
  }

  /*
  |--------------------------------------------------------------------------
  | Faculty Clash
  |--------------------------------------------------------------------------
  */

  const facultyConflict =
    await Timetable.findOne({
      faculty,
      day,
      startTime,
      _id: {
        $ne: ignoreTimetableId,
      },
    });

  if (facultyConflict) {
    throw new ApiError(
      409,
      "Faculty already has another class at this time."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Classroom Clash
  |--------------------------------------------------------------------------
  */

  const roomConflict =
    await Timetable.findOne({
      roomNumber,
      day,
      startTime,
      _id: {
        $ne: ignoreTimetableId,
      },
    });

  if (roomConflict) {
    throw new ApiError(
      409,
      "Room is already occupied."
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Course Clash
  |--------------------------------------------------------------------------
  */

  const classConflict =
    await Timetable.findOne({
      course,
      semester,
      day,
      startTime,
      _id: {
        $ne: ignoreTimetableId,
      },
    });

  if (classConflict) {
    throw new ApiError(
      409,
      "Another class already exists for this semester."
    );
  }

  return true;
};

export default validateTimetable;