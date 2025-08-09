const { errorResponse, successResponse } = require("../utils/apiResponse");
const categoryProxyService = require("../services/categoryProxyService");
const { extractTokenFromHeader } = require("../utils/token");

exports.fetchAllCategories = async (request, response) => {
  try {
    const categories = await categoryProxyService.fetchAllCategories();
    return response.send(categories);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.addNewCategory = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    const message = await categoryProxyService.addNewCategory(
      request.body,
      token
    );
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.updateCategoryById = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    const message = await categoryProxyService.updateCategoryById(
      request.body,
      request.params.categoryId,
      token
    );

    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.deleteCategoryById = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);

    const message = await categoryProxyService.deleteCategoryById(
      request.params.categoryId,
      token
    );
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};
