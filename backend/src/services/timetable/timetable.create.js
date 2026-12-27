import Timetable from "../../models/Timetable.js";

import validateTimetable from "./timetable.validation.js";

const createTimetable = async (
  timetableData
) => {
  await validateTimetable(
    timetableData
  );

  const timetable =
    await Timetable.create(
      timetableData
    );

  return timetable;
};

export default createTimetable;