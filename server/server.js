import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./db.js";
import packageRoutes from "./routes/packages.js";

const app = express();
const PORT = 5000;

// middlewares
app.use(cors());
app.use(express.json());

// static folder for images
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// connect to DB
connectDB();

// routes
app.use("/api/packages", packageRoutes);

// start server
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
