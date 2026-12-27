import Faculty from "../models/Faculty.js";
import Department from "../models/Department.js";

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

const crud = crudService(Faculty, {
  searchFields: [
    "employeeId",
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
  ],
});

/*
|--------------------------------------------------------------------------
| Create Faculty
|--------------------------------------------------------------------------
*/

const create = async (facultyData) => {
  validateObjectId(facultyData.department, "Department");

  const department = await Department.findById(facultyData.department);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  await checkDuplicate({
    model: Faculty,
    field: "employeeId",
    value: facultyData.employeeId,
    message: "Employee ID already exists.",
  });

  await checkDuplicate({
    model: Faculty,
    field: "email",
    value: facultyData.email,
    message: "Email already exists.",
  });

  const faculty = await Faculty.create(
    pickFields(facultyData, [
      "department",
      "employeeId",
      "firstName",
      "lastName",
      "email",
      "phone",
      "gender",
      "qualification",
      "specialization",
      "experience",
      "joiningDate",
      "salary",
      "address",
      "status",
      "user",
    ])
  );

  return faculty.toResponse();
};

/*
|--------------------------------------------------------------------------
| Update Faculty
|--------------------------------------------------------------------------
*/

const update = async (facultyId, updateData) => {
  validateObjectId(facultyId, "Faculty");

  const faculty = await Faculty.findById(facultyId);

  if (!faculty) {
    throw new ApiError(404, "Faculty not found.");
  }

  if (updateData.department) {
    validateObjectId(updateData.department, "Department");

    const department = await Department.findById(updateData.department);

    if (!department) {
      throw new ApiError(404, "Department not found.");
    }
  }

  if (
    updateData.employeeId &&
    updateData.employeeId !== faculty.employeeId
  ) {
    await checkDuplicate({
      model: Faculty,
      field: "employeeId",
      value: updateData.employeeId,
      excludeId: facultyId,
      message: "Employee ID already exists.",
    });
  }

  if (
    updateData.email &&
    updateData.email !== faculty.email
  ) {
    await checkDuplicate({
      model: Faculty,
      field: "email",
      value: updateData.email,
      excludeId: facultyId,
      message: "Email already exists.",
    });
  }

  Object.assign(
    faculty,
    pickFields(updateData, [
      "department",
      "employeeId",
      "firstName",
      "lastName",
      "email",
      "phone",
      "gender",
      "qualification",
      "specialization",
      "experience",
      "joiningDate",
      "salary",
      "address",
      "status",
      "user",
    ])
  );

  await faculty.save();

  return faculty.toResponse();
};

/*
|--------------------------------------------------------------------------
| Faculty Service
|--------------------------------------------------------------------------
*/

const facultyService = {
  create,
  update,
  ...crud,
};

export default facultyService;