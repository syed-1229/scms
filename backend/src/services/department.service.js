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

const crud = crudService(Department, {
  searchFields: ["departmentCode", "departmentName"],
});

/*
|--------------------------------------------------------------------------
| Create Department
|--------------------------------------------------------------------------
*/

const create = async (departmentData) => {
  await checkDuplicate({
    model: Department,
    field: "departmentCode",
    value: departmentData.departmentCode,
    message: "Department code already exists.",
  });

  await checkDuplicate({
    model: Department,
    field: "departmentName",
    value: departmentData.departmentName,
    message: "Department name already exists.",
  });

  const department = await Department.create(
    pickFields(departmentData, [
      "departmentCode",
      "departmentName",
      "description",
      "email",
      "phone",
      "hod",
      "status",
    ])
  );

  return department.toResponse();
};

/*
|--------------------------------------------------------------------------
| Update Department
|--------------------------------------------------------------------------
*/

const update = async (departmentId, updateData) => {
  validateObjectId(departmentId, "Department");

  const department = await Department.findById(departmentId);

  if (!department) {
    throw new ApiError(404, "Department not found.");
  }

  await checkDuplicate({
    model: Department,
    field: "departmentCode",
    value: updateData.departmentCode,
    excludeId: departmentId,
    message: "Department code already exists.",
  });

  await checkDuplicate({
    model: Department,
    field: "departmentName",
    value: updateData.departmentName,
    excludeId: departmentId,
    message: "Department name already exists.",
  });

  Object.assign(
    department,
    pickFields(updateData, [
      "departmentCode",
      "departmentName",
      "description",
      "email",
      "phone",
      "hod",
      "status",
    ])
  );

  await department.save();

  return department.toResponse();
};

/*
|--------------------------------------------------------------------------
| Department Service
|--------------------------------------------------------------------------
*/

const departmentService = {
  create,
  update,
  ...crud,
};

export default departmentService;