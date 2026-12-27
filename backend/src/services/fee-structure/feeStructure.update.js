import FeeStructure from "../../models/FeeStructure.js";

import ApiError from "../../utils/ApiError.js";

import validateFeeStructure from "./feeStructure.validation.js";



/*
|--------------------------------------------------------------------------
| Update Fee Structure
|--------------------------------------------------------------------------
*/

const updateFeeStructure = async (

  feeStructureId,

  feeData

) => {


  /*
  |--------------------------------------------------------------------------
  | Find Existing
  |--------------------------------------------------------------------------
  */

  const feeStructure =
    await FeeStructure.findById(
      feeStructureId
    );



  if (!feeStructure) {

    throw new ApiError(
      404,
      "Fee structure not found."
    );

  }



  /*
  |--------------------------------------------------------------------------
  | Validate Updated Data
  |--------------------------------------------------------------------------
  */

  await validateFeeStructure({

    course:
      feeData.course ||
      feeStructure.course,


    semester:
      feeData.semester ||
      feeStructure.semester,


    academicYear:
      feeData.academicYear ||
      feeStructure.academicYear,


    tuitionFee:
      feeData.tuitionFee ??
      feeStructure.tuitionFee,


    examFee:
      feeData.examFee ??
      feeStructure.examFee,


    libraryFee:
      feeData.libraryFee ??
      feeStructure.libraryFee,


    otherFee:
      feeData.otherFee ??
      feeStructure.otherFee,


    ignoreFeeStructureId:
      feeStructureId,

  });



  /*
  |--------------------------------------------------------------------------
  | Calculate Total
  |--------------------------------------------------------------------------
  */

  const totalAmount =

    (feeData.tuitionFee ??
      feeStructure.tuitionFee) +

    (feeData.examFee ??
      feeStructure.examFee) +

    (feeData.libraryFee ??
      feeStructure.libraryFee) +

    (feeData.otherFee ??
      feeStructure.otherFee);



  /*
  |--------------------------------------------------------------------------
  | Update
  |--------------------------------------------------------------------------
  */

  Object.assign(

    feeStructure,

    feeData,

    {
      totalAmount,
    }

  );



  await feeStructure.save();



  return feeStructure;

};



export default updateFeeStructure;