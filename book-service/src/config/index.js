const {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  BOOK_TABLE,
  CATEGORY_TABLE,
  BOOK_CATEGORY_TABLE,
  BOOK_CATEGORY_VIEW,
  SECRET_KEY,
} = require("./config");
const pool = require("./db");

module.exports = {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  POOL: pool,
  BOOK_TABLE,
  CATEGORY_TABLE,
  SECRET_KEY,
  BOOK_CATEGORY_TABLE,
  BOOK_CATEGORY_VIEW,
};
