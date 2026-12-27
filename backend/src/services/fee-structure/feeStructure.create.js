import FeeStructure from "../../models/FeeStructure.js";

import validateFeeStructure from "./feeStructure.validation.js";



/*
|--------------------------------------------------------------------------
| Create Fee Structure
|--------------------------------------------------------------------------
*/

const createFeeStructure = async (
  feeData
) => {


  /*
  |--------------------------------------------------------------------------
  | Validate
  |--------------------------------------------------------------------------
  */

  await validateFeeStructure(
    feeData
  );



  /*
  |--------------------------------------------------------------------------
  | Calculate Total Amount
  |--------------------------------------------------------------------------
  */

  const totalAmount =

    (feeData.tuitionFee || 0) +

    (feeData.examFee || 0) +

    (feeData.libraryFee || 0) +

    (feeData.otherFee || 0);



  /*
  |--------------------------------------------------------------------------
  | Create
  |--------------------------------------------------------------------------
  */

  const feeStructure =
    await FeeStructure.create({

      course:
        feeData.course,


      semester:
        feeData.semester,


      academicYear:
        feeData.academicYear,


      tuitionFee:
        feeData.tuitionFee,


      examFee:
        feeData.examFee || 0,


      libraryFee:
        feeData.libraryFee || 0,


      otherFee:
        feeData.otherFee || 0,


      totalAmount,

    });



  return feeStructure;

};



export default createFeeStructure;