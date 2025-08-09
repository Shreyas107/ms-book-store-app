const { POOL, USER_TABLE } = require("../config");
const { BOOK_URL } = require("../config/config");
const { hashPassword, comparePassword } = require("../utils/hash");
const { createToken } = require("../utils/token");
const axios = require("axios");

exports.getAllUsers = async () => {
  try {
    const [rows] = await POOL.query(`SELECT * FROM ${USER_TABLE}`);
    return rows;
  } catch (error) {
    console.error("Error fetching users:", error.message);
    throw error;
  }
};

exports.registerUserService = async ({
  firstName,
  lastName,
  email,
  password,
}) => {
  try {
    if (!firstName || !lastName || !email || !password) {
      throw new Error("Fields cannot be empty");
    }

    const hashed = await hashPassword(password);
    // console.log("hashed: ", hashed);

    const sql = `INSERT INTO ${USER_TABLE}
                (first_name, last_name, email, password) 
                VALUES (?, ?, ?, ?)`;

    const [result] = await POOL.query(sql, [
      firstName,
      lastName,
      email,
      hashed,
    ]);

    return result;
  } catch (error) {
    throw error;
  }
};

exports.loginUserService = async ({ email, password }) => {
  try {
    if (!email || !password) throw new Error("Fields cannot be empty!");

    const sql = `SELECT * FROM ${USER_TABLE} WHERE email = ?`;

    const [rows] = await POOL.query(sql, [email]);

    // if form-email does not exists in db
    if (rows.length === 0) throw new Error("Incorrect Email or Password!");

    const user = rows[0];
    const isMatch = await comparePassword(password, user.password);

    // if form-password and db-password does not match
    if (!isMatch) throw new Error("Incorrect Email or Password!");

    // if user is in-active
    if (user.is_active === 0) throw new Error("User is not active. ");

    // creating the token with user object
    const token = createToken(user);
    return token;
  } catch (error) {
    throw error;
  }
};

exports.getAllBooks = async () => {
  try {
    const response = await axios.get(`${BOOK_URL}/book/all`);

    return response.data;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw new Error("Could not fetch books");
  }
};
