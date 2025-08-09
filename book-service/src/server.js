const app = require("./app");
const { PORT, HOST } = require("./config");

app.listen(PORT, () => {
  console.log(`Book Server Started at: http://${HOST}:${PORT}/`);
});
