const { POOL, BOOK_CATEGORY_TABLE, BOOK_CATEGORY_VIEW } = require("../config");

exports.getAllBooksWithCategory = async (categoryName) => {
  try {
    let sql = `SELECT * FROM ${BOOK_CATEGORY_VIEW}`;
    let values = [];

    if (categoryName) {
      sql += ` WHERE category_name = ?`;
      values.push(categoryName);
    }

    const [rows] = await POOL.query(sql, values);

    return rows;
  } catch (error) {
    console.log("error: ", error);
    throw error;
  }
};

exports.assignBookACategory = async ({ bookId, categoryId }) => {
  try {
    if (!bookId || !categoryId) throw `bookId and categoryId are Required!`;

    const sql = `INSERT INTO ${BOOK_CATEGORY_TABLE}
            (book_id, category_id) VALUES (?, ?)`;

    const [rows] = await POOL.query(sql, [bookId, categoryId]);

    return rows;
  } catch (error) {
    console.log("error: ", error);

    if (error.code === `ER_DUP_ENTRY`) {
      throw `Book already belongs to this Category.`;
    }
    throw error;
  }
};

exports.updateBookCategory = async ({
  bookId,
  oldCategoryId,
  newCategoryId,
}) => {
  try {
    if (!bookId || !oldCategoryId || !newCategoryId) {
      throw "bookId, oldCategoryId, and newCategoryId are required.";
    }

    const deleteSql = `DELETE FROM ${BOOK_CATEGORY_TABLE} WHERE book_id = ? AND category_id = ?`;
    await POOL.query(deleteSql, [bookId, oldCategoryId]);

    const insertSql = `INSERT INTO ${BOOK_CATEGORY_TABLE} (book_id, category_id) VALUES (?, ?)`;
    const [result] = await POOL.query(insertSql, [bookId, newCategoryId]);

    console.log("result: ", result);
    return result;
  } catch (error) {
    console.error("Error updating book category:", error);
    throw error;
  }
};

exports.removeBookFromCategory = async ({ bookId, categoryId }) => {
  try {
    if (!bookId || !categoryId) {
      throw "bookId and categoryId are required.";
    }

    const sql = `DELETE FROM ${BOOK_CATEGORY_TABLE} WHERE book_id = ? AND category_id = ?`;
    const [result] = await POOL.query(sql, [bookId, categoryId]);

    return result;
  } catch (error) {
    console.error("Error removing book from category:", error);
    throw error;
  }
};
