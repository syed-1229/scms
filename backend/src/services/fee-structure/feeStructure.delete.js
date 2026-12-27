import FeeStructure from "../../models/FeeStructure.js";

import ApiError from "../../utils/ApiError.js";



/*
|--------------------------------------------------------------------------
| Delete Fee Structure
|--------------------------------------------------------------------------
*/

const deleteFeeStructure = async (

  feeStructureId

) => {


  /*
  |--------------------------------------------------------------------------
  | Check Exists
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
  | Delete
  |--------------------------------------------------------------------------
  */

  await FeeStructure.findByIdAndDelete(
    feeStructureId
  );



  return true;

};



export default deleteFeeStructure;