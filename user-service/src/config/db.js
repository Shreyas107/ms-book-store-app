const mysql = require("mysql2/promise");
const { USER, DATABASE, PASSWORD } = require("./config");

const pool = mysql.createPool({
  host: "localhost",
  user: USER,
  database: DATABASE,
  password: PASSWORD,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 10,
  idleTimeout: 60000,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

module.exports = pool;
