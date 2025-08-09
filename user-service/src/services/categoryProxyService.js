const { callCategoryService } = require("../shared/categoryServiceClient");

exports.fetchAllCategories = async () => {
  try {
    const response = await callCategoryService(`/category/all`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

exports.addNewCategory = async (categoryData, token) => {
  try {
    const response = await callCategoryService(
      `/category/add`,
      `POST`,
      categoryData,
      token
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

exports.updateCategoryById = async (categoryData, categoryId, token) => {
  try {
    const response = await callCategoryService(
      `/category/update/byId/${categoryId}`,
      `PUT`,
      categoryData,
      token
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};

exports.deleteCategoryById = async (categoryId, token) => {
  try {
    const response = await callCategoryService(
      `/category/delete/byId/${categoryId}`,
      `DELETE`,
      {},
      token
    );

    return response.data;
  } catch (error) {
    throw error;
  }
};
