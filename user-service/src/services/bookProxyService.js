const { callBookService } = require("../shared/bookServiceClient");
const {
  callBookCategoryService,
  callBookCategoryParamsService,
} = require("../shared/bookCategoryServiceClient");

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

exports.fetchAllBooksOfACategory = async (categoryName) => {
  try {
    console.log("UESR: categoryName: ", categoryName);
    const response = await callBookCategoryParamsService(
      `/all`,
      `GET`,
      categoryName ? { categoryName } : {}
    );

    return response.data;
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
};

exports.addBookIntoCategory = async (data, token) => {
  try {
    const response = await callBookCategoryService(
      `/assign`,
      `POST`,
      data,
      token
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

exports.updateBookCategory = async (data, token) => {
  try {
    const response = await callBookCategoryService(
      `/update`,
      `PUT`,
      data,
      token
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

exports.removeBookFromCategory = async (data, token) => {
  try {
    const response = await callBookCategoryService(
      `/remove`,
      `DELETE`,
      data,
      token
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};
