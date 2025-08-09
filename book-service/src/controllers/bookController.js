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

exports.addNewBook = async (request, response) => {
  try {
    const message = await bookService.addNewBook(request.body);

    if (message.affectedRows === 0) throw `something went wrong`;

    return response.send(successResponse(`Book added successfully.`));
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.updateBook = async (request, response) => {
  try {
    const { bookId } = request.params;

    const message = await bookService.updateBookById(request.body, bookId);

    if (message.affectedRows === 0) throw `Book not found with Id: ${bookId}`;

    return response.send(successResponse(`Book updated successfully.`));
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.deleteBook = async (request, response) => {
  try {
    const { bookId } = request.params;

    const message = await bookService.deleteBookById(bookId);

    if (message.affectedRows === 0) throw `Book not found with Id: ${bookId}`;

    return response.send(successResponse(`Book deleted successfully.`));
  } catch (error) {
    console.log("error: ", error);
    return response.send(errorResponse(error));
  }
};
