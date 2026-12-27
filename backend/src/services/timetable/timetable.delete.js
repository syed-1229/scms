import Timetable from "../../models/Timetable.js";

import ApiError from "../../utils/ApiError.js";



const deleteTimetable = async (

  timetableId

) => {

  const timetable =
    await Timetable.findById(
      timetableId
    );

  if (!timetable) {

    throw new ApiError(
      404,
      "Timetable not found."
    );

  }

  await Timetable.findByIdAndDelete(
    timetableId
  );

  return true;

};

export default deleteTimetable;