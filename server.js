import { app } from "./app.js";
import { config } from "./src_config.js";
import { connectMongo, disconnectMongo } from "./src_db.js";

const startServer = async () => {
  try {
    await connectMongo();

    app.listen(config.port, () => {
      console.log(`LabMidAWT API running on port ${config.port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

process.on("SIGINT", async () => {
  await disconnectMongo();
  process.exit(0);
});

process.on("SIGTERM", async () => {
  await disconnectMongo();
  process.exit(0);
});

startServer();
