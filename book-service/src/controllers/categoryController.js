const categoryService = require("../services/categoryService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

exports.getAllCategories = async (request, response) => {
  try {
    const categories = await categoryService.getAllCategories();

    if (categories.length === 0) throw "No Categories Found.";

    return response.send(successResponse(categories, "categories"));
  } catch (error) {
    return response.send(errorResponse(error.message || error));
  }
};

exports.addNewCategory = async (request, response) => {
  try {
    const message = await categoryService.addNewCategory(request.body);

    if (message.affectedRows > 0)
      return response
        .status(201)
        .send(successResponse(`Category added with Id: ${message.insertId}`));
  } catch (error) {
    return response.status(500).send(errorResponse(error));
  }
};

exports.updateCategory = async (request, response) => {
  try {
    const { categoryId } = request.params;
    const message = await categoryService.updateCategory(
      request.body,
      categoryId
    );

    if (message.affectedRows === 0)
      throw `Category not found with Id: ${categoryId}`;

    return response.send(successResponse(`Category updated successfully.`));
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.deleteCategory = async (request, response) => {
  try {
    const { categoryId } = request.params;

    const message = await categoryService.deleteCategory(categoryId);

    if (message.affectedRows === 0)
      throw `Category not found with Id: ${categoryId}`;

    return response.send(successResponse(`Category deleted successfully.`));
  } catch (error) {
    return response.send(errorResponse(error));
  }
};
