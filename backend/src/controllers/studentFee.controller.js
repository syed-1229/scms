import asyncHandler from "../utils/asyncHandler.js";

import * as studentFeeService from "../services/student-fee/studentFee.service.js";

import { verifyPayment } from "../services/student-fee/studentFee.payment.js";



/*
|--------------------------------------------------------------------------
| Create Student Fee
|--------------------------------------------------------------------------
*/

const createStudentFee = asyncHandler(

  async (req, res) => {


    const studentFee =

      await studentFeeService.create(

        req.body

      );



    res.status(201).json({

      success: true,

      message:

        "Student fee created successfully.",

      data: studentFee,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Get All Student Fees
|--------------------------------------------------------------------------
*/

const getStudentFees = asyncHandler(

  async (req, res) => {


    const studentFees =

      await studentFeeService.list(

        req.query

      );



    res.status(200).json({

      success: true,

      message:

        "Student fees fetched successfully.",

      data: studentFees,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Get Student Fee By ID
|--------------------------------------------------------------------------
*/

const getStudentFeeById = asyncHandler(

  async (req, res) => {


    const studentFee =

      await studentFeeService.get(

        req.params.id

      );



    res.status(200).json({

      success: true,

      message:

        "Student fee fetched successfully.",

      data: studentFee,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Update Student Fee
|--------------------------------------------------------------------------
*/

const updateStudentFee = asyncHandler(

  async (req, res) => {


    const studentFee =

      await studentFeeService.update(

        req.params.id,

        req.body

      );



    res.status(200).json({

      success: true,

      message:

        "Student fee updated successfully.",

      data: studentFee,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Delete Student Fee
|--------------------------------------------------------------------------
*/

const deleteStudentFee = asyncHandler(

  async (req, res) => {


    await studentFeeService.remove(

      req.params.id

    );



    res.status(200).json({

      success: true,

      message:

        "Student fee deleted successfully.",

    });


  }

);



/*
|--------------------------------------------------------------------------
| Verify Student Payment (approve / reject)
|--------------------------------------------------------------------------
*/

const verifyStudentFeePayment = asyncHandler(

  async (req, res) => {


    const result =

      await verifyPayment(

        req.params.id,

        req.params.paymentId,

        req.body,

        req.user

      );



    res.status(200).json({

      success: true,

      message:

        result.payment.status === "SUCCESS"

          ? "Payment approved."

          : "Payment rejected.",

      data: result,

    });


  }

);



export {

  createStudentFee,

  getStudentFees,

  getStudentFeeById,

  updateStudentFee,

  deleteStudentFee,

  verifyStudentFeePayment,

};