const {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  USER_TABLE,
  BOOK_SERVICE_URL,
  CATEGORY_SERVICE_URL,
} = require("./config");
const pool = require("./db");

module.exports = {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  POOL: pool,
  USER_TABLE,
  BOOK_SERVICE_URL,
  CATEGORY_SERVICE_URL,
};
