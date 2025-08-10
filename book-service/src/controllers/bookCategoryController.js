const bookCategoryService = require("../services/bookCategoryService");
const { successResponse, errorResponse } = require("../utils/apiResponse");

exports.getAllBooksWithCategory = async (request, response) => {
  try {
    const { categoryName } = request.query;
    console.log("request: ", request.params);
    const books = await bookCategoryService.getAllBooksWithCategory(
      categoryName
    );

    if (books.length === 0)
      return response.send(
        successResponse(`No Books found with category name: ${categoryName}`)
      );

    return response.send(successResponse(books, "books"));
  } catch (error) {
    console.log("error: ", error);
    return response.send(errorResponse(error));
  }
};

exports.assignBookCategory = async (request, response) => {
  try {
    const message = await bookCategoryService.assignBookACategory(request.body);

    console.log("message: ", message);

    return response.send(
      successResponse(`Book added into Category successfully.`)
    );
  } catch (error) {
    console.log("error: ", error);
    return response.send(errorResponse(error));
  }
};

exports.updateBookCategory = async (request, response) => {
  try {
    const message = await bookCategoryService.updateBookCategory(request.body);

    if (message.affectedRows > 0)
      return response.send(
        successResponse(`Book has been updated with new category.`)
      );
    else throw `No book found in this category`;
  } catch (error) {
    console.log("error: ", error);
    if (error.code === `ER_DUP_ENTRY`)
      return response.send(
        errorResponse(`Book already belongs to this category.`)
      );

    return response.send(errorResponse(error));
  }
};

exports.removeBookFromCategory = async (request, response) => {
  try {
    const message = await bookCategoryService.removeBookFromCategory(
      request.body
    );

    if (message.affectedRows > 0)
      return response.send(
        successResponse(`Book removed from category successfully.`)
      );
    else throw `No book found in this category!`;
  } catch (error) {
    return response.send(errorResponse(error));
  }
};
