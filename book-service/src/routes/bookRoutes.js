const router = require("express").Router();
const bookController = require("../controllers/bookController");

// get all books
router.get("/all", bookController.getAllBooks);

module.exports = router;
