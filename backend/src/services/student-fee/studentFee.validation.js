import StudentFee from "../../models/StudentFee.js";

import Student from "../../models/Student.js";

import FeeStructure from "../../models/FeeStructure.js";

import ApiError from "../../utils/ApiError.js";



/*
|--------------------------------------------------------------------------
| Validate Student Fee
|--------------------------------------------------------------------------
*/

const validateStudentFee = async (

  data

) => {


  const {

    student,

    feeStructure,

    totalAmount,

    paidAmount,

    ignoreStudentFeeId,

  } = data;



  /*
  |--------------------------------------------------------------------------
  | Student Validation
  |--------------------------------------------------------------------------
  */

  const studentExists =

    await Student.findById(

      student

    );



  if (!studentExists) {

    throw new ApiError(

      404,

      "Student not found."

    );

  }



  /*
  |--------------------------------------------------------------------------
  | Fee Structure Validation
  |--------------------------------------------------------------------------
  */

  const feeExists =

    await FeeStructure.findById(

      feeStructure

    );



  if (!feeExists) {

    throw new ApiError(

      404,

      "Fee structure not found."

    );

  }



  /*
  |--------------------------------------------------------------------------
  | Duplicate Assignment Check
  |--------------------------------------------------------------------------
  */

  const duplicate =

    await StudentFee.findOne({

      student,

      feeStructure,

      _id: {

        $ne:

          ignoreStudentFeeId,

      },

    });



  if (duplicate) {

    throw new ApiError(

      409,

      "Fee already assigned to this student."

    );

  }



  /*
  |--------------------------------------------------------------------------
  | Amount Validation
  |--------------------------------------------------------------------------
  */

  if (

    paidAmount !== undefined &&

    paidAmount > totalAmount

  ) {

    throw new ApiError(

      400,

      "Paid amount cannot exceed total amount."

    );

  }



  return true;

};



export default validateStudentFee;