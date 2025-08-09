const { successResponse, errorResponse } = require("../utils/apiResponse");
const bookService = require("../services/bookService");

exports.getAllBooks = async (request, response) => {
  try {
    const allBooks = await bookService.getAllBooks();

    if (allBooks.length === 0)
      return response.send(successResponse("No Books Found."));

    return response.send(successResponse(allBooks, "books"));
  } catch (error) {
    console.log("error: ", error);
    return response.status(500).send(errorResponse(error));
  }
};
