const {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  BOOK_TABLE,
  CATEGORY_TABLE,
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
};
