const { errorResponse } = require("../utils/apiResponse");
const bookProxyService = require("../services/bookProxyService");
const { extractTokenFromHeader } = require("../utils/token");

exports.fetchAllBooks = async (request, response) => {
  try {
    const books = await bookProxyService.getAllBooks();

    return response.send(books);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.addNewBook = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    // console.log("token: ", token);

    const message = await bookProxyService.addNewBook(request.body, token);
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.updateBookById = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);

    const message = await bookProxyService.updateBookById(
      request.body,
      request.params.bookId,
      token
    );

    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.deleteBookById = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);

    const message = await bookProxyService.deleteBookById(
      request.params.bookId,
      token
    );

    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.fetchAllBooksOfaCategory = async (request, response) => {
  try {
    const { categoryName } = request.query;
    const books = await bookProxyService.fetchAllBooksOfACategory(categoryName);
    return response.send(books);
  } catch (error) {
    // console.log("error: ", error);
    return response.send(errorResponse(error));
  }
};

exports.addBookIntoCategory = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    const message = await bookProxyService.addBookIntoCategory(
      request.body,
      token
    );
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.updateBookCategory = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    const message = await bookProxyService.updateBookCategory(
      request.body,
      token
    );
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};

exports.removeBookFromCategory = async (request, response) => {
  try {
    const token = extractTokenFromHeader(request);
    const message = await bookProxyService.removeBookFromCategory(
      request.body,
      token
    );
    return response.send(message);
  } catch (error) {
    return response.send(errorResponse(error));
  }
};
