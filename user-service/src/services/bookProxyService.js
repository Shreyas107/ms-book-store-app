const axios = require("axios");
const { BOOK_SERVICE_URL } = require("../config");
const { callBookService } = require("../shared/bookServiceClient");

exports.getAllBooks2 = async () => {
  try {
    const response = await axios.get(`${BOOK_SERVICE_URL}/book/all`);

    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

exports.getAllBooks = async () => {
  try {
    const response = await callBookService(`/book/all`);

    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

exports.addNewBook = async (bookData, token) => {
  try {
    const response = await callBookService(
      `/book/add`,
      `POST`,
      bookData,
      token
    );

    return response.data;
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
};

exports.updateBookById = async (bookData, bookId, token) => {
  try {
    const response = await callBookService(
      `/book/update/byId/${bookId}`,
      `PUT`,
      bookData,
      token
    );

    return response.data;
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
};

exports.deleteBookById = async (bookId, token) => {
  try {
    const response = await callBookService(
      `/book/delete/byId/${bookId}`,
      `DELETE`,
      {},
      token
    );

    return response.data;
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
};
