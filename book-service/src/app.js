const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const bookRoutes = require("./routes/bookRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const bookCategoryRoutes = require("./routes/bookCategoryRoutes");

const app = express();

// global middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());

// book routes
app.use("/book", bookRoutes);

// category routes
app.use("/category", categoryRoutes);

// book with category routes
app.use("/book-category", bookCategoryRoutes);

module.exports = app;
