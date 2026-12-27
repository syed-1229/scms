import createExamResult from "./examResult.create.js";

import {
  getAll,
  getById,
} from "./examResult.query.js";

import updateExamResult from "./examResult.update.js";

import deleteExamResult from "./examResult.delete.js";



/*
|--------------------------------------------------------------------------
| Create
|--------------------------------------------------------------------------
*/

const create = async (
  data,
  scope = null
) => {

  return createExamResult(
    data,
    scope
  );

};



/*
|--------------------------------------------------------------------------
| Get All
|--------------------------------------------------------------------------
*/

const list = async (
  query,
  scope = null
) => {

  return getAll(
    query,
    scope
  );

};



/*
|--------------------------------------------------------------------------
| Get By ID
|--------------------------------------------------------------------------
*/

const get = async (
  resultId,
  scope = null
) => {

  return getById(
    resultId,
    scope
  );

};



/*
|--------------------------------------------------------------------------
| Update
|--------------------------------------------------------------------------
*/

const update = async (
  resultId,
  data,
  scope = null
) => {

  return updateExamResult(
    resultId,
    data,
    scope
  );

};



/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

const remove = async (
  resultId,
  scope = null
) => {

  return deleteExamResult(
    resultId,
    scope
  );

};



export {
  create,
  list,
  get,
  update,
  remove,
};