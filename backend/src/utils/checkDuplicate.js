import ApiError from "./ApiError.js";

const checkDuplicate = async ({
  model,
  field,
  value,
  excludeId = null,
  message,
}) => {
  if (value === undefined || value === null || value === "") {
    return;
  }

  const query = {
    [field]: value,
  };

  if (excludeId) {
    query._id = {
      $ne: excludeId,
    };
  }

  const exists = await model.findOne(query);

  if (exists) {
    throw new ApiError(
      409,
      message || `${field} already exists.`
    );
  }
};

export default checkDuplicate;