import createStudentFee from "./studentFee.create.js";

import {

  getAll,

  getById,

} from "./studentFee.query.js";

import updateStudentFee from "./studentFee.update.js";

import deleteStudentFee from "./studentFee.delete.js";



/*
|--------------------------------------------------------------------------
| Create
|--------------------------------------------------------------------------
*/

const create = async (

  data

) => {

  return createStudentFee(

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

  studentFeeId

) => {

  return getById(

    studentFeeId

  );

};




/*
|--------------------------------------------------------------------------
| Update
|--------------------------------------------------------------------------
*/

const update = async (

  studentFeeId,

  data

) => {

  return updateStudentFee(

    studentFeeId,

    data

  );

};




/*
|--------------------------------------------------------------------------
| Delete
|--------------------------------------------------------------------------
*/

const remove = async (

  studentFeeId

) => {

  return deleteStudentFee(

    studentFeeId

  );

};



export {

  create,

  list,

  get,

  update,

  remove,

};