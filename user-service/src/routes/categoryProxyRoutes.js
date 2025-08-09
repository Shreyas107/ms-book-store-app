const router = require("express").Router();
const categoryProxyController = require("../controllers/categoryProxyController");

// fetch all categories
router.get("/all", categoryProxyController.fetchAllCategories);

// add new category
router.post("/add", categoryProxyController.addNewCategory);

// update category by id
router.put(
  "/update/byId/:categoryId",
  categoryProxyController.updateCategoryById
);

// delete category by id
router.delete(
  "/delete/byId/:categoryId",
  categoryProxyController.deleteCategoryById
);

module.exports = router;
