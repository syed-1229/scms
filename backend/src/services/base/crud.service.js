import ApiError from "../../utils/ApiError.js";
import buildSearchQuery from "../../utils/buildSearchQuery.js";
import getPagination from "../../utils/pagination.js";
import validateObjectId from "../../utils/validateObjectId.js";

const crudService = (model, options = {}) => {
  const {
    searchFields = [],
    populate = null,
    defaultSort = { createdAt: -1 },
  } = options;

  /*
  |--------------------------------------------------------------------------
  | Get All
  |--------------------------------------------------------------------------
  */

  const getAll = async (query = {}) => {
    const { page, limit, skip } = getPagination(
      query.page,
      query.limit
    );

    const searchQuery = buildSearchQuery(
      query.search,
      searchFields
    );

    let findQuery = model.find(searchQuery);

    if (populate) {
      if (Array.isArray(populate)) {
        populate.forEach((item) => {
          findQuery = findQuery.populate(item);
        });
      } else {
        findQuery = findQuery.populate(populate);
      }
    }

    const [items, total] = await Promise.all([
      findQuery
        .sort(defaultSort)
        .skip(skip)
        .limit(limit),

      model.countDocuments(searchQuery),
    ]);

    return {
      items,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  };

  /*
  |--------------------------------------------------------------------------
  | Get By Id
  |--------------------------------------------------------------------------
  */

  const getById = async (id) => {
    validateObjectId(id, model.modelName);

    let query = model.findById(id);

    if (populate) {
      if (Array.isArray(populate)) {
        populate.forEach((item) => {
          query = query.populate(item);
        });
      } else {
        query = query.populate(populate);
      }
    }

    const item = await query;

    if (!item) {
      throw new ApiError(
        404,
        `${model.modelName} not found.`
      );
    }

    return item;
  };

  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  const remove = async (id) => {
    validateObjectId(id, model.modelName);

    const item = await model.findById(id);

    if (!item) {
      throw new ApiError(
        404,
        `${model.modelName} not found.`
      );
    }

    await item.deleteOne();

    return {
      message: `${model.modelName} deleted successfully.`,
    };
  };

  /*
  |--------------------------------------------------------------------------
  | Exists
  |--------------------------------------------------------------------------
  */

  const exists = async (filter) => {
    return model.exists(filter);
  };

  /*
  |--------------------------------------------------------------------------
  | Count
  |--------------------------------------------------------------------------
  */

  const count = async (filter = {}) => {
    return model.countDocuments(filter);
  };

  return {
    getAll,
    getById,
    remove,
    exists,
    count,
  };
};

export default crudService;