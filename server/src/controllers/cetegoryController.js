const createError = require("http-errors");
const { cetegoryModel } = require("../models/cetegoryModel");
const {
  createCetegoryService,
  updateCetegoryService,
  deleteCetegoryService,
} = require("../services/cetegoryService");
const { successResponse } = require("./responseController");
const { default: slugify } = require("slugify");

const createCetegory = async (req, res, next) => {
  try {
    const { name } = req.body;

    const newCetegory = await createCetegoryService(name);

    return successResponse(res, {
      statusCode: 200,
      message: "Cetegory created successfully !",
      payload: { newCetegory },
    });
  } catch (error) {
    next(error);
  }
};

const getCetegories = async (req, res, next) => {
  try {
    const cetegory = await cetegoryModel.find({}).select("name slug").lean();

    successResponse(res, {
      statusCode: 200,
      message: "Cetegory were returned successfully",
      payload: cetegory,
    });
  } catch (error) {
    throw new Error("Unable to find cetegory");
  }
};

const getCetegory = async (req, res, next) => {
  try {
    const slug = req.params;
    const cetegory = await cetegoryModel
      .findOne(slug)
      .select("name slug")
      .lean();

    if (!cetegory) {
      throw createError(404, "invalid slug");
    }

    successResponse(res, {
      statusCode: 200,
      message: "Cetegory were returned successfully",
      payload: cetegory,
    });
  } catch (error) {
    next(error);
  }
};

const updateCetegory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const { name } = req.body;

    if (!name) {
      throw new Error("Cetegory name is required");
    }

    const updateCetegory = await updateCetegoryService(slug, name);

    if (!updateCetegory) throw new Error("Not found");

    successResponse(res, {
      statusCode: 200,
      message: "Cetegory were updated successfully",
      payload: updateCetegory,
    });
  } catch (error) {
    next(error);
  }
};

const deleteCetegory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const result = await deleteCetegoryService(slug);

    successResponse(res, {
      statusCode: 200,
      message: "Cetegory was deleted successfully",
      payload: result,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createCetegory,
  getCetegories,
  getCetegory,
  updateCetegory,
  deleteCetegory,
};
