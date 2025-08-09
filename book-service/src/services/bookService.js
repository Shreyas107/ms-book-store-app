const { BOOK_TABLE } = require("../config/config");
const { POOL } = require("../config/index");

exports.getAllBooks = async () => {
  try {
    const [rows] = await POOL.query(`SELECT * FROM ${BOOK_TABLE}`);
    return rows;
  } catch (error) {
    console.log("Error Fetching books: ", error.message);
    throw error;
  }
};
