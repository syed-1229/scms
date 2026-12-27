import StudentFee from "../../models/StudentFee.js";

import FeeStructure from "../../models/FeeStructure.js";

import validateStudentFee from "./studentFee.validation.js";

import { computeFeeTotals } from "./studentFee.amounts.js";

import toAdminPayment from "./studentFee.adminPayment.js";



/*
|--------------------------------------------------------------------------
| Create Student Fee
|--------------------------------------------------------------------------
*/

const createStudentFee = async (

  feeData

) => {


  /*
  |--------------------------------------------------------------------------
  | Get Fee Structure Amount
  |--------------------------------------------------------------------------
  */

  const feeStructure =

    await FeeStructure.findById(

      feeData.feeStructure

    );



  const totalAmount =

    feeData.totalAmount ??

    feeStructure?.totalAmount;



// Payments recorded by the admin office are settled immediately
const payments =
  (feeData.payments || []).map(toAdminPayment);


const {
  paidAmount,
  pendingAmount,
  status,
} = computeFeeTotals(totalAmount, payments);



  /*
  |--------------------------------------------------------------------------
  | Validation
  |--------------------------------------------------------------------------
  */

  await validateStudentFee({

    ...feeData,

    totalAmount,

    paidAmount,

  });



  /*
  |--------------------------------------------------------------------------
  | Create
  |--------------------------------------------------------------------------
  */

  const studentFee =

    await StudentFee.create({

      student:

        feeData.student,


      feeStructure:

        feeData.feeStructure,


      totalAmount,


      paidAmount,

      payments,


      pendingAmount,


      status,


      remarks:

        feeData.remarks || "",


    });



  return studentFee;

};



export default createStudentFee;