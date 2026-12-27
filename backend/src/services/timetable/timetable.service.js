import createTimetable from "./timetable.create.js";

import {
  getAll,
  getById,
} from "./timetable.query.js";

import updateTimetable from "./timetable.update.js";

import deleteTimetable from "./timetable.delete.js";



const create = async (data) => {
  return createTimetable(data);
};



const list = async (query) => {
  return getAll(query);
};



const get = async (id) => {
  return getById(id);
};



const update = async (
  id,
  data
) => {
  return updateTimetable(
    id,
    data
  );
};



const remove = async (id) => {
  return deleteTimetable(id);
};



export {
  create,
  list,
  get,
  update,
  remove,
};