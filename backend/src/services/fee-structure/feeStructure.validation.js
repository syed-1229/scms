import FeeStructure from "../../models/FeeStructure.js";
import Course from "../../models/Course.js";

import ApiError from "../../utils/ApiError.js";



/*
|--------------------------------------------------------------------------
| Validate Fee Structure
|--------------------------------------------------------------------------
*/

const validateFeeStructure = async (
  data
) => {


  const {
    course,
    semester,
    academicYear,
    tuitionFee,
    examFee,
    libraryFee,
    otherFee,
    ignoreFeeStructureId,
  } = data;



  /*
  |--------------------------------------------------------------------------
  | Course Validation
  |--------------------------------------------------------------------------
  */

  const courseExists =
    await Course.findById(
      course
    );


  if (!courseExists) {

    throw new ApiError(
      404,
      "Course not found."
    );

  }



  /*
  |--------------------------------------------------------------------------
  | Semester Validation
  |--------------------------------------------------------------------------
  */

  if (
    semester < 1 ||
    semester > courseExists.semesterCount
  ) {

    throw new ApiError(
      400,
      "Invalid semester for this course."
    );

  }



  /*
  |--------------------------------------------------------------------------
  | Duplicate Check
  |--------------------------------------------------------------------------
  */

  const duplicate =
    await FeeStructure.findOne({

      course,

      semester,

      academicYear,

      _id: {
        $ne:
          ignoreFeeStructureId,
      },

    });



  if (duplicate) {

    throw new ApiError(
      409,
      "Fee structure already exists for this course, semester and academic year."
    );

  }



  /*
  |--------------------------------------------------------------------------
  | Fee Validation
  |--------------------------------------------------------------------------
  */

  const fees = [

    tuitionFee,

    examFee,

    libraryFee,

    otherFee,

  ];



  if (
    fees.some(
      (fee) =>
        fee !== undefined &&
        fee < 0
    )
  ) {

    throw new ApiError(
      400,
      "Fee amount cannot be negative."
    );

  }



  return true;

};



export default validateFeeStructure;