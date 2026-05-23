import mongoose from "mongoose";
import { config } from "./src_config.js";
import { seedDatabase } from "./src_store.js";

export const connectMongo = async () => {
  await mongoose.connect(config.mongoUri);
  await seedDatabase();
  const dbName = mongoose.connection.name || "unknown";
  console.log(`MongoDB connected (${dbName})`);
};

export const disconnectMongo = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
};
