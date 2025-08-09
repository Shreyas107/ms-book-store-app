const router = require("express").Router();
const categoryController = require("../controllers/categoryController");
const { verifyAdmin } = require("../middlewares/authMiddleware");

// get all categories
router.get("/all", categoryController.getAllCategories);

//! ADMIN routes
router.use(verifyAdmin);

// add new category
router.post("/add", categoryController.addNewCategory);

// update category by Id
router.put("/update/byId/:categoryId", categoryController.updateCategory);

// delete category by Id
router.delete("/delete/byId/:categoryId", categoryController.deleteCategory);

module.exports = router;
