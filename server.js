const app = require("./src/app");
const pool = require("./src/config/db");

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await pool.query("SELECT NOW()");
    console.log("DB connection working");

    app.listen(port, function () {
      console.log("Server running on " + port);
    });
  } catch (err) {
    console.log("Error found", err);
    process.exit(-1);
  }
};

start();
