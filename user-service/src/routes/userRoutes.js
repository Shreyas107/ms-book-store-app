const router = require("express").Router();
const userController = require("../controllers/userController");

router.get("/all-users", userController.getAllUsers);
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

// calling book routes
router.get("/all-books", userController.getAllBooks);

module.exports = router;
