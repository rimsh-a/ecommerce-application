import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import path from "path";
import cookieParser from "cookie-parser";

dotenv.config();

// Connect Database
connectDB();

const app = express();
app.use(express.json());
app.use(cookieParser());
// Routes
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));


// Serve uploads folder
app.use("/uploads", express.static("uploads"));

// Route
app.use("/api/upload", uploadRoutes);