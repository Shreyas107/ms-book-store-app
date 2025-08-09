const router = require("express").Router();
const bookProxyController = require("../controllers/bookProxyController");

// fetch all books
router.get("/all", bookProxyController.fetchAllBooks);

// add new book
router.post("/add", bookProxyController.addNewBook);

// update book by id
router.put("/update/byId/:bookId", bookProxyController.updateBookById);

// delete book by id
router.delete("/delete/byId/:bookId", bookProxyController.deleteBookById);

module.exports = router;
