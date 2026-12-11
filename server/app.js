import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import adminRoutes from "./routes/admin.js";
import authRoutes from "./routes/auth.js";
import employeeRoutes from "./routes/employee.js";

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.set("trust proxy", 1);
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("This origin is not allowed by CORS."));
    },
  }),
);
app.use(express.json({ limit: "1mb" }));

// ==========================================
// 1. API ROUTES (Pehle API ko resolve hone do)
// ==========================================
app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok", service: "ems-api" });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/employee", employeeRoutes);

// ==========================================
// 2. FRONTEND STATIC FILES SERVE KARO
// ==========================================
// Note: "dist" wahi folder hona chahiye jo aapke frontend build ke baad banta hai
// Agar backend Render pe alag hai aur frontend Vercel/Netlify pe hai, 
// toh ye step skip karo (par aapne Render pe hi serve kiya hai)
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(path.join(__dirname, "../dist"))); // Adjust path according to your folder structure

// ==========================================
// 3. CATCH-ALL ROUTE (SPA FIX)
// ==========================================
// Agar koi API ya static file se match nahi karta, toh index.html bhej do
// ⚠️ Ye line sabse last me honi chahiye, errorHandler se bhi pehle
app.get("/{*splat}", (req, res, next) => {
  // Agar request api se start ho rahi hai, toh errorHandler ko bhej do
  if (req.originalUrl.startsWith("/api")) {
    return next();
  }
  res.sendFile(path.join(__dirname, "../dist", "index.html"));
});

// ==========================================
// 4. ERROR HANDLERS (Sabse last me)
// ==========================================
app.use(notFound);
app.use(errorHandler);

export default app;
