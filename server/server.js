import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import app from "./app.js";
import { connectDatabase } from "./config/db.js";
import User from "./models/User.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(currentDirectory, ".env") });

const port = Number(process.env.PORT || 5000);

const createDefaultAdmin = async () => {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be configured.");
  }

  const adminExists = await User.exists({ email });

  if (!adminExists) {
    await User.create({
      name: process.env.ADMIN_NAME || "System Admin",
      email,
      password,
      role: "admin",
    });
    console.log("Default admin account created.");
  }
};

const startServer = async () => {
  await connectDatabase();
  await createDefaultAdmin();

  app.listen(port, "0.0.0.0", () => {
    console.log(`EMS API is running on port ${port}.`);
  });
};

startServer().catch((error) => {
  console.error("Server startup failed:", error.message);
  process.exit(1);
});
