const { CATEGORY_TABLE, POOL } = require("../config");

exports.getAllCategories = async () => {
  try {
    const sql = `SELECT * FROM ${CATEGORY_TABLE}`;

    const [rows] = await POOL.query(sql);
    return rows;
  } catch (error) {
    console.log("Error Fetching categories: ", error.message);
    throw error;
  }
};

exports.addNewCategory = async ({ categoryName, description }) => {
  try {
    if (!categoryName || !description) {
      throw "Both Fields are Required!";
    }

    const sql = `INSERT INTO ${CATEGORY_TABLE}
                (name, description)
                VALUES (?, ?)`;

    const [rows] = await POOL.query(sql, [categoryName, description]);

    return rows;
  } catch (error) {
    // checking for duplicate entry
    if (error.code === "ER_DUP_ENTRY") {
      throw "Category name already exists.";
    }
    throw error;
  }
};

exports.updateCategory = async ({ categoryName, description }, categoryId) => {
  try {
    if (!categoryName || !description) {
      throw "Both Fields are Required!";
    }

    const sql = `UPDATE ${CATEGORY_TABLE}
            SET name = ?, description = ?
            WHERE category_id = ?`;

    const [rows] = await POOL.query(sql, [
      categoryName,
      description,
      categoryId,
    ]);

    return rows;
  } catch (error) {
    throw error;
  }
};

exports.deleteCategory = async (categoryId) => {
  try {
    if (!categoryId) throw `CategoryId is Required!`;

    const sql = `DELETE FROM ${CATEGORY_TABLE}
                WHERE category_id = ?`;

    const [rows] = await POOL.query(sql, [categoryId]);

    return rows;
  } catch (error) {
    throw error;
  }
};
