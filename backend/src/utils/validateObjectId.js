import mongoose from "mongoose";
import ApiError from "./ApiError.js";

const validateObjectId = (id, resource = "Resource") => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, `Invalid ${resource} id.`);
  }
};

export default validateObjectId;