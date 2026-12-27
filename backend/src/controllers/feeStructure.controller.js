import asyncHandler from "../utils/asyncHandler.js";

import * as feeStructureService from "../services/fee-structure/feeStructure.service.js";



/*
|--------------------------------------------------------------------------
| Create Fee Structure
|--------------------------------------------------------------------------
*/

const createFeeStructure = asyncHandler(

  async (req, res) => {


    const feeStructure =

      await feeStructureService.create(

        req.body

      );



    res.status(201).json({

      success: true,

      message:
        "Fee structure created successfully.",

      data: feeStructure,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Get All Fee Structures
|--------------------------------------------------------------------------
*/

const getFeeStructures = asyncHandler(

  async (req, res) => {


    const feeStructures =

      await feeStructureService.list(

        req.query

      );



    res.status(200).json({

      success: true,

      message:
        "Fee structures fetched successfully.",

      data: feeStructures,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Get Fee Structure By ID
|--------------------------------------------------------------------------
*/

const getFeeStructureById = asyncHandler(

  async (req, res) => {


    const feeStructure =

      await feeStructureService.get(

        req.params.id

      );



    res.status(200).json({

      success: true,

      message:
        "Fee structure fetched successfully.",

      data: feeStructure,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Update Fee Structure
|--------------------------------------------------------------------------
*/

const updateFeeStructure = asyncHandler(

  async (req, res) => {


    const feeStructure =

      await feeStructureService.update(

        req.params.id,

        req.body

      );



    res.status(200).json({

      success: true,

      message:
        "Fee structure updated successfully.",

      data: feeStructure,

    });


  }

);




/*
|--------------------------------------------------------------------------
| Delete Fee Structure
|--------------------------------------------------------------------------
*/

const deleteFeeStructure = asyncHandler(

  async (req, res) => {


    await feeStructureService.remove(

      req.params.id

    );



    res.status(200).json({

      success: true,

      message:
        "Fee structure deleted successfully.",

    });


  }

);



export {
  createFeeStructure,
  getFeeStructures,
  getFeeStructureById,
  updateFeeStructure,
  deleteFeeStructure,
};