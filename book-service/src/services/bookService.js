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

exports.addNewBook = async ({
  title,
  author,
  description,
  price,
  stock,
  releaseYear,
}) => {
  try {
    if (!title || !author || !description || !price || !stock || !releaseYear)
      throw `All fields are required!`;

    const sql = `INSERT INTO ${BOOK_TABLE}
            (title, author, description, price, stock, release_year)
            VALUES (?, ?, ?, ?, ?, ?)`;

    const [rows] = await POOL.query(sql, [
      title,
      author,
      description,
      price,
      stock,
      releaseYear,
    ]);
    return rows;
  } catch (error) {
    throw error;
  }
};

exports.updateBookById = async (
  { title, author, description, price, stock, releaseYear },
  bookId
) => {
  try {
    if (
      !title ||
      !author ||
      !description ||
      !price ||
      !stock ||
      !releaseYear ||
      !bookId
    )
      throw `All fields are required!`;

    const sql = `UPDATE ${BOOK_TABLE}
            set title = ?, author = ?, description = ?, price = ?, stock = ?, release_year = ?
            WHERE book_id = ?`;

    const [rows] = await POOL.query(sql, [
      title,
      author,
      description,
      price,
      stock,
      releaseYear,
      bookId,
    ]);
    return rows;
  } catch (error) {
    throw error;
  }
};

exports.deleteBookById = async (bookId) => {
  try {
    const sql = `DELETE FROM ${BOOK_TABLE} WHERE book_id = ?`;

    const [rows] = await POOL.query(sql, [bookId]);
    return rows;
  } catch (error) {
    throw error;
  }
};
