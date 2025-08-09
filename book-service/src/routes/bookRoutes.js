const router = require("express").Router();
const bookController = require("../controllers/bookController");
const { verifyAdmin } = require("../middlewares/authMiddleware");

// fetch all books
router.get("/all", bookController.getAllBooks);

//! ADMIN routes
router.use(verifyAdmin);

// add new book
router.post("/add", bookController.addNewBook);

// update a book by Id
router.put("/update/byId/:bookId", bookController.updateBook);

// delete a book by Id
router.delete("/delete/byId/:bookId", bookController.deleteBook);

module.exports = router;
