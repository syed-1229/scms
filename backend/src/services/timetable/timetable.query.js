import Timetable from "../../models/Timetable.js";
import ApiError from "../../utils/ApiError.js";
import getPagination from "../../utils/pagination.js";



/*
|--------------------------------------------------------------------------
| Get All Timetables
|--------------------------------------------------------------------------
*/

const getAll = async (query = {}) => {

  const { page, limit } = getPagination(
    query.page,
    query.limit
  );

  const filter = {};

  if (query.department) {
    filter.department = query.department;
  }

  if (query.course) {
    filter.course = query.course;
  }

  if (query.semester) {
    filter.semester = Number(query.semester);
  }

  if (query.faculty) {
    filter.faculty = query.faculty;
  }

  if (query.subject) {
    filter.subject = query.subject;
  }

  if (query.day) {
    filter.day = query.day;
  }

  if (query.status) {
    filter.status = query.status;
  }

  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([

    Timetable.find(filter)

      .populate(
        "department",
        "departmentCode departmentName"
      )

      .populate(
        "course",
        "courseCode courseName"
      )

      .populate(
        "subject",
        "subjectCode subjectName semester"
      )

      .populate(
        "faculty",
        "employeeId firstName lastName"
      )

      .sort({
        day: 1,
        startTime: 1,
      })

      .skip(skip)

      .limit(limit),

    Timetable.countDocuments(filter),

  ]);

  return {

    items,

    pagination: {

      total,

      page,

      limit,

      totalPages: Math.ceil(total / limit),

    },

  };

};



/*
|--------------------------------------------------------------------------
| Get Timetable By ID
|--------------------------------------------------------------------------
*/

const getById = async (id) => {

  const timetable =
    await Timetable.findById(id)

      .populate(
        "department",
        "departmentCode departmentName"
      )

      .populate(
        "course",
        "courseCode courseName"
      )

      .populate(
        "subject",
        "subjectCode subjectName semester"
      )

      .populate(
        "faculty",
        "employeeId firstName lastName"
      );

  if (!timetable) {

    throw new ApiError(
      404,
      "Timetable not found."
    );

  }

  return timetable;

};

export {

  getAll,

  getById,

};