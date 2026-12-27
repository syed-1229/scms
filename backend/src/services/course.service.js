import Course from "../models/Course.js";
import Department from "../models/Department.js";

import crudService from "./base/crud.service.js";

import {
  ApiError,
  validateObjectId,
  checkDuplicate,
  pickFields,
} from "../utils/index.js";

/*
|--------------------------------------------------------------------------
| Base CRUD Service
|--------------------------------------------------------------------------
*/

const crud = crudService(Course, {
  searchFields: ["courseCode", "courseName"],
  populate: {
    path: "department",
    select: "departmentCode departmentName",
  },
});

/*
|--------------------------------------------------------------------------
| Create Course
|--------------------------------------------------------------------------
*/

const create = async (courseData) => {
  validateObjectId(courseData.department, "Department");

  const department = await Department.findById(courseData.department);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  await checkDuplicate({
    model: Course,
    field: "courseCode",
    value: courseData.courseCode,
    message: "Course code already exists.",
  });

  await checkDuplicate({
    model: Course,
    field: "courseName",
    value: courseData.courseName,
    message: "Course name already exists.",
  });

  const course = await Course.create(
    pickFields(courseData, [
      "department",
      "courseCode",
      "courseName",
      "duration",
      "semesterCount",
      "description",
      "status",
    ])
  );

  return course.toResponse();
};

/*
|--------------------------------------------------------------------------
| Update Course
|--------------------------------------------------------------------------
*/

const update = async (courseId, updateData) => {
  validateObjectId(courseId, "Course");

  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(404, "Course not found.");
  }

  if (updateData.department) {
    validateObjectId(updateData.department, "Department");

    const department = await Department.findById(updateData.department);

    if (!department) {
      throw new ApiError(404, "Department not found.");
    }
  }

  await checkDuplicate({
    model: Course,
    field: "courseCode",
    value: updateData.courseCode,
    excludeId: courseId,
    message: "Course code already exists.",
  });

  await checkDuplicate({
    model: Course,
    field: "courseName",
    value: updateData.courseName,
    excludeId: courseId,
    message: "Course name already exists.",
  });

  Object.assign(
    course,
    pickFields(updateData, [
      "department",
      "courseCode",
      "courseName",
      "duration",
      "semesterCount",
      "description",
      "status",
    ])
  );

  await course.save();

  return course.toResponse();
};

/*
|--------------------------------------------------------------------------
| Course Service
|--------------------------------------------------------------------------
*/

const courseService = {
  create,
  update,
  ...crud,
};

export default courseService;