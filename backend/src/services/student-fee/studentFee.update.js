import StudentFee from "../../models/StudentFee.js";

import ApiError from "../../utils/ApiError.js";

import validateStudentFee from "./studentFee.validation.js";

import { computeFeeTotals } from "./studentFee.amounts.js";

import toAdminPayment from "./studentFee.adminPayment.js";



/*
|--------------------------------------------------------------------------
| Update Student Fee
|--------------------------------------------------------------------------
*/

const updateStudentFee = async (

  studentFeeId,

  feeData

) => {


  /*
  |--------------------------------------------------------------------------
  | Find Existing
  |--------------------------------------------------------------------------
  */

  const studentFee =

    await StudentFee.findById(

      studentFeeId

    );



  if (!studentFee) {

    throw new ApiError(

      404,

      "Student fee not found."

    );

  }



  const totalAmount =

    feeData.totalAmount ??

    studentFee.totalAmount;



/*
|--------------------------------------------------------------------------
| Merge Payments
|--------------------------------------------------------------------------
*/

const existingPayments =
  studentFee.payments || [];

// Payments recorded by the admin office are settled immediately
const newPayments =
  (feeData.payments || []).map(toAdminPayment);

const payments = [
  ...existingPayments,
  ...newPayments,
];


/*
|--------------------------------------------------------------------------
| Calculate Amounts & Status
|--------------------------------------------------------------------------
*/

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

    student:

      feeData.student ||

      studentFee.student,


    feeStructure:

      feeData.feeStructure ||

      studentFee.feeStructure,


    totalAmount,


    paidAmount,


    ignoreStudentFeeId:

      studentFeeId,

  });



  /*
  |--------------------------------------------------------------------------
  | Update
  |--------------------------------------------------------------------------
  */

Object.assign(
  studentFee,
  feeData,
  {
    totalAmount,
    payments,
    paidAmount,
    pendingAmount,
    status,
  }
);



  await studentFee.save();



  return studentFee;

};



export default updateStudentFee;