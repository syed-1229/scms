import FeeStructure from "../../models/FeeStructure.js";

import ApiError from "../../utils/ApiError.js";

import getPagination from "../../utils/pagination.js";



/*
|--------------------------------------------------------------------------
| Get All Fee Structures
|--------------------------------------------------------------------------
*/

const getAll = async (
  query = {}
) => {


  const {
    page,
    limit,
  } = getPagination(
    query.page,
    query.limit
  );



  const filter = {};



  if (query.course) {

    filter.course =
      query.course;

  }



  if (query.semester) {

    filter.semester =
      query.semester;

  }



  if (query.academicYear) {

    filter.academicYear =
      query.academicYear;

  }



  const skip =
    (page - 1) * limit;



  const [
    items,
    total,
  ] = await Promise.all([



    FeeStructure.find(
      filter
    )

      .populate(
        "course",
        "courseCode courseName semesterCount"
      )

      .sort({
        createdAt: -1,
      })

      .skip(skip)

      .limit(limit),



    FeeStructure.countDocuments(
      filter
    ),


  ]);



  return {

    items,

    pagination: {

      total,

      page,

      limit,

      totalPages:
        Math.ceil(
          total / limit
        ),

    },

  };

};




/*
|--------------------------------------------------------------------------
| Get Fee Structure By ID
|--------------------------------------------------------------------------
*/

const getById = async (
  feeStructureId
) => {


  const feeStructure =
    await FeeStructure.findById(
      feeStructureId
    )

      .populate(
        "course",
        "courseCode courseName semesterCount"
      );



  if (!feeStructure) {

    throw new ApiError(
      404,
      "Fee structure not found."
    );

  }



  return feeStructure;

};



export {
  getAll,
  getById,
};