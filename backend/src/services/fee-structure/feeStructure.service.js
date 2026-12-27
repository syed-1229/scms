import createFeeStructure from "./feeStructure.create.js";

import {
  getAll,
  getById,
} from "./feeStructure.query.js";

import updateFeeStructure from "./feeStructure.update.js";

import deleteFeeStructure from "./feeStructure.delete.js";



/*
|--------------------------------------------------------------------------
| Create
|--------------------------------------------------------------------------
*/

const create = async (
  data
) => {

  return createFeeStructure(
    data
  );

};




/*
|--------------------------------------------------------------------------
| List
|--------------------------------------------------------------------------
*/

const list = async (
  query
) => {

  return getAll(
    query
  );

};




/*
|--------------------------------------------------------------------------
| Get By ID
|--------------------------------------------------------------------------
*/

const get = async (
  feeStructureId
) => {

  return getById(
    feeStructureId
  );

};




/*
|--------------------------------------------------------------------------
| Update
|--------------------------------------------------------------------------
*/

const update = async (

  feeStructureId,

  data

) => {

  return updateFeeStructure(

    feeStructureId,

    data

  );

};




/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

const remove = async (

  feeStructureId

) => {

  return deleteFeeStructure(

    feeStructureId

  );

};



export {
  create,
  list,
  get,
  update,
  remove,
};