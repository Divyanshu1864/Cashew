const express = require("express");
const app = express();

require("dotenv").config();

app.use(express.json());
app.use(express.urlencoded(true));
app.use("/api/categories", require("./routes/categories"));
app.use("/api/expense", require("./routes/expense"));
app.get("/", function (req, res) {
  // res.send("All good running");
  res.json({ status: "ok", message: "server is running fine" });
});

module.exports = app;
