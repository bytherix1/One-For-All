
require("dotenv").config();

const app = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 5000;

let server;

const startServer = async () => {
  try {
    // Connect to MongoDB first
    await connectDB();

    // Start Express after successful database connection
    server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(
        `Health API: http://localhost:${PORT}/api/v1/health`
      );
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

const shutdown = async (signal) => {
  console.log(`${signal} received. Shutting down...`);

  if (server) {
    server.close(async () => {
      const mongoose = require("mongoose");
      await mongoose.connection.close();

      console.log("Server and database connection closed.");
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

startServer();
