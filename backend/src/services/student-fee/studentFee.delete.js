import StudentFee from "../../models/StudentFee.js";

import ApiError from "../../utils/ApiError.js";



/*
|--------------------------------------------------------------------------
| Delete Student Fee
|--------------------------------------------------------------------------
*/

const deleteStudentFee = async (

  studentFeeId

) => {


  /*
  |--------------------------------------------------------------------------
  | Check Exists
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



  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  await StudentFee.findByIdAndDelete(

    studentFeeId

  );



  return true;

};



export default deleteStudentFee;