const {
  PORT,
  HOST,
  USER,
  DATABASE,
  PASSWORD,
  USER_TABLE,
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
};
