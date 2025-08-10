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

// fetch all books of a category
router.get("/category/all", bookProxyController.fetchAllBooksOfaCategory);

// assign book into category
router.post("/category/assign", bookProxyController.addBookIntoCategory);

// update a book category
router.put("/category/update", bookProxyController.updateBookCategory);

// remove a book from category
router.delete("/category/remove", bookProxyController.removeBookFromCategory);

module.exports = router;
