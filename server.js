const app = require("./src/app");
const { testConnection, shutdown } = require("./src/config/db");

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    await testConnection();
    console.log("DB connection working");

    const server = app.listen(port, () => {
      console.log(`[Server] Running on http://localhost:${port}`);
    });
    const gracefulShutdown = async (signal) => {
      console.log(`\n[Server] ${signal} received. Shutting down...`);
      server.close(async () => {
        await shutdown();
        process.exit(0);
      });
    };
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));
    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
  } catch (err) {
    console.error("[Server] Failed to start:", err.message);
    process.exit(1);
  }
};
start();
