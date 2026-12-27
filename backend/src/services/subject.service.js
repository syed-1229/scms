import Subject from "../models/Subject.js";
import Department from "../models/Department.js";
import Course from "../models/Course.js";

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

const crud = crudService(Subject, {
  searchFields: ["subjectCode", "subjectName"],
  populate: [
    {
      path: "department",
      select: "departmentCode departmentName",
    },
    {
      path: "course",
      select: "courseCode courseName semesterCount",
    },
  ],
});

/*
|--------------------------------------------------------------------------
| Create Subject
|--------------------------------------------------------------------------
*/

const create = async (subjectData) => {
  validateObjectId(subjectData.department, "Department");
  validateObjectId(subjectData.course, "Course");

  const department = await Department.findById(subjectData.department);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  const course = await Course.findById(subjectData.course);

  if (!course) {
    throw new ApiError(404, "Course not found.");
  }

  // Verify course belongs to department
  if (course.department.toString() !== subjectData.department) {
    throw new ApiError(
      400,
      "Selected course does not belong to the selected department."
    );
  }

  // Semester validation
  if (subjectData.semester > course.semesterCount) {
    throw new ApiError(
      400,
      `Semester cannot exceed ${course.semesterCount}.`
    );
  }

  await checkDuplicate({
    model: Subject,
    field: "subjectCode",
    value: subjectData.subjectCode,
    message: "Subject code already exists.",
  });

  await checkDuplicate({
    model: Subject,
    field: "subjectName",
    value: subjectData.subjectName,
    message: "Subject name already exists.",
  });

  const subject = await Subject.create(
    pickFields(subjectData, [
      "department",
      "course",
      "subjectCode",
      "subjectName",
      "semester",
      "credits",
      "description",
      "status",
    ])
  );

  return subject.toResponse();
};

/*
|--------------------------------------------------------------------------
| Update Subject
|--------------------------------------------------------------------------
*/

const update = async (subjectId, updateData) => {
  validateObjectId(subjectId, "Subject");

  const subject = await Subject.findById(subjectId);

  if (!subject) {
    throw new ApiError(404, "Subject not found.");
  }

  const departmentId = updateData.department || subject.department;
  const courseId = updateData.course || subject.course;

  validateObjectId(departmentId, "Department");
  validateObjectId(courseId, "Course");

  const department = await Department.findById(departmentId);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  const course = await Course.findById(courseId);

  if (!course) {
    throw new ApiError(404, "Course not found.");
  }

  if (course.department.toString() !== departmentId.toString()) {
    throw new ApiError(
      400,
      "Selected course does not belong to the selected department."
    );
  }

  if (
    updateData.semester &&
    updateData.semester > course.semesterCount
  ) {
    throw new ApiError(
      400,
      `Semester cannot exceed ${course.semesterCount}.`
    );
  }

  await checkDuplicate({
    model: Subject,
    field: "subjectCode",
    value: updateData.subjectCode,
    excludeId: subjectId,
    message: "Subject code already exists.",
  });

  await checkDuplicate({
    model: Subject,
    field: "subjectName",
    value: updateData.subjectName,
    excludeId: subjectId,
    message: "Subject name already exists.",
  });

  Object.assign(
    subject,
    pickFields(updateData, [
      "department",
      "course",
      "subjectCode",
      "subjectName",
      "semester",
      "credits",
      "description",
      "status",
    ])
  );

  await subject.save();

  return subject.toResponse();
};

/*
|--------------------------------------------------------------------------
| Subject Service
|--------------------------------------------------------------------------
*/

const subjectService = {
  create,
  update,
  ...crud,
};

export default subjectService;