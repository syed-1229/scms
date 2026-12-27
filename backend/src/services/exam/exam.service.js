import createExam from "./exam.create.js";

import {
  getAll,
  getById,
} from "./exam.query.js";

import updateExam from "./exam.update.js";

import deleteExam from "./exam.delete.js";



const create = async (data) => {
  return createExam(data);
};



const list = async (query, scope = null) => {
  return getAll(query, scope);
};



const get = async (examId, scope = null) => {
  return getById(examId, scope);
};



const update = async (
  examId,
  data
) => {
  return updateExam(
    examId,
    data
  );
};



const remove = async (
  examId
) => {
  return deleteExam(
    examId
  );
};



export {
  create,
  list,
  get,
  update,
  remove,
};