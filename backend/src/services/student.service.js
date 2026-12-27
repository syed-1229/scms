import Student from "../models/Student.js";
import Department from "../models/Department.js";
import Course from "../models/Course.js";

import crudService from "./base/crud.service.js";

import {
  ApiError,
  checkDuplicate,
  pickFields,
  validateObjectId,
} from "../utils/index.js";

/*
|--------------------------------------------------------------------------
| Base CRUD Service
|--------------------------------------------------------------------------
*/

const crud = crudService(Student, {
  searchFields: [
    "studentId",
    "firstName",
    "lastName",
    "email",
    "phone",
  ],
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
| Create Student
|--------------------------------------------------------------------------
*/

const create = async (studentData) => {
  validateObjectId(studentData.department, "Department");
  validateObjectId(studentData.course, "Course");

  const department = await Department.findById(studentData.department);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  const course = await Course.findById(studentData.course);

  if (!course) {
    throw new ApiError(404, "Course not found.");
  }

  if (course.department.toString() !== studentData.department) {
    throw new ApiError(
      400,
      "Selected course does not belong to the selected department."
    );
  }

  if (studentData.semester > course.semesterCount) {
    throw new ApiError(
      400,
      `Semester cannot exceed ${course.semesterCount}.`
    );
  }

  await checkDuplicate({
    model: Student,
    field: "studentId",
    value: studentData.studentId,
    message: "Student ID already exists.",
  });

  await checkDuplicate({
    model: Student,
    field: "email",
    value: studentData.email,
    message: "Email already exists.",
  });

  const student = await Student.create(
    pickFields(studentData, [
      "department",
      "course",
      "user",
      "studentId",
      "firstName",
      "lastName",
      "email",
      "phone",
      "gender",
      "dateOfBirth",
      "admissionDate",
      "semester",
      "guardianName",
      "guardianPhone",
      "address",
      "status",
    ])
  );

  return student.toResponse();
};

/*
|--------------------------------------------------------------------------
| Update Student
|--------------------------------------------------------------------------
*/

const update = async (studentId, updateData) => {
  validateObjectId(studentId, "Student");

  const student = await Student.findById(studentId);

  if (!student) {
    throw new ApiError(404, "Student not found.");
  }

  const departmentId = updateData.department || student.department;
  const courseId = updateData.course || student.course;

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

  const semester = updateData.semester ?? student.semester;

  if (semester > course.semesterCount) {
    throw new ApiError(
      400,
      `Semester cannot exceed ${course.semesterCount}.`
    );
  }

  if (
    updateData.studentId &&
    updateData.studentId !== student.studentId
  ) {
    await checkDuplicate({
      model: Student,
      field: "studentId",
      value: updateData.studentId,
      excludeId: studentId,
      message: "Student ID already exists.",
    });
  }

  if (
    updateData.email &&
    updateData.email !== student.email
  ) {
    await checkDuplicate({
      model: Student,
      field: "email",
      value: updateData.email,
      excludeId: studentId,
      message: "Email already exists.",
    });
  }

  Object.assign(
    student,
    pickFields(updateData, [
      "department",
      "course",
      "user",
      "studentId",
      "firstName",
      "lastName",
      "email",
      "phone",
      "gender",
      "dateOfBirth",
      "admissionDate",
      "semester",
      "guardianName",
      "guardianPhone",
      "address",
      "status",
    ])
  );

  await student.save();

  return student.toResponse();
};

/*
|--------------------------------------------------------------------------
| Student Service
|--------------------------------------------------------------------------
*/

const studentService = {
  create,
  update,
  ...crud,
};

export default studentService;