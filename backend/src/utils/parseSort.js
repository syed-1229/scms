const parseSort = (
  sortBy = "createdAt",
  order = "desc"
) => {
  return {
    [sortBy]: order === "asc" ? 1 : -1,
  };
};

export default parseSort;