const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const helmet = require("helmet");

const userRoutes = require("./routes/userRoutes");
const bookProxyRoutes = require("./routes/bookProxyRoutes");
const categoryProxyRoutes = require("./routes/categoryProxyRoutes");
const { checkAuthentication } = require("./middlewares/checkAuthentication");

const app = express();

// global middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
app.use(helmet());
app.use(checkAuthentication);

app.use("/user", userRoutes);
app.use("/book", bookProxyRoutes);
app.use("/category", categoryProxyRoutes);

module.exports = app;
