const { BOOK_TABLE, POOL } = require("../config");

exports.getAllBooks = async () => {
  try {
    const [rows] = await POOL.query(`SELECT * FROM ${BOOK_TABLE}`);
    return rows;
  } catch (error) {
    console.log("Error Fetching books: ", error.message);
    throw error;
  }
};
