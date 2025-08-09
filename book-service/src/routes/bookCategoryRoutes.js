const router = require("express").Router();
const bookCategoryController = require("../controllers/bookCategoryController");
const { verifyAdmin } = require("../middlewares/authMiddleware");

// fetch all books by category (category name is optional)
router.get("/all", bookCategoryController.getAllBooksWithCategory);

//! ADMIN routes
router.use(verifyAdmin);

// assign a book a new category
router.post("/assign", bookCategoryController.assignBookCategory);

// update a book category
router.put("/update", bookCategoryController.updateBookCategory);

// remove a book from category
router.delete("/remove", bookCategoryController.removeBookFromCategory);

module.exports = router;
