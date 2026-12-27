const pickFields = (object, allowedFields = []) => {
  return allowedFields.reduce((result, field) => {
    if (object[field] !== undefined) {
      result[field] = object[field];
    }

    return result;
  }, {});
};

export default pickFields;