const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");
const bookRoutes = require("./routes/bookRoutes");

const app = express();

// global middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());

// book routes
app.use("/book", bookRoutes);

module.exports = app;
