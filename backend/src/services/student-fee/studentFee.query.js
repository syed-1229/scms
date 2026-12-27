import StudentFee from "../../models/StudentFee.js";

import ApiError from "../../utils/ApiError.js";

import getPagination from "../../utils/pagination.js";



/*
|--------------------------------------------------------------------------
| Get All Student Fees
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



  if (query.student) {

    filter.student =

      query.student;

  }



  if (query.feeStructure) {

    filter.feeStructure =

      query.feeStructure;

  }



  if (query.status) {

    filter.status =

      query.status;

  }



  const skip =

    (page - 1) * limit;



  const [

    items,

    total,

  ] = await Promise.all([



    StudentFee.find(

      filter

    )

      .populate(

        "student",

        "studentId firstName lastName email"

      )

      .populate(

        {

          path: "feeStructure",

          populate: {

            path: "course",

            select:

              "courseCode courseName"

          }

        }

      )

      .sort({

        createdAt: -1,

      })

      .skip(skip)

      .limit(limit),



    StudentFee.countDocuments(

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
| Get Student Fee By ID
|--------------------------------------------------------------------------
*/

const getById = async (

  studentFeeId

) => {


  const studentFee =

    await StudentFee.findById(

      studentFeeId

    )

      .populate(

        "student",

        "studentId firstName lastName email"

      )

      .populate(

        {

          path: "feeStructure",

          populate: {

            path: "course",

            select:

              "courseCode courseName"

          }

        }

      );



  if (!studentFee) {

    throw new ApiError(

      404,

      "Student fee not found."

    );

  }



  return studentFee;

};



export {

  getAll,

  getById,

};