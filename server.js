import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import connectDB from "./database/db.js";

import authRoutes from "./routes/authRoutes.js";
import recipeRoutes from "./routes/recipeRoutes.js";

dotenv.config();

const app = express();

// database connection
connectDB();

// middleware
app.use(cors());

app.use(express.json());

app.use(cookieParser());


// routes

// auth routes
app.use("/api/auth", authRoutes);

// recipe routes
app.use("/api/recipes", recipeRoutes);


// server start
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on PORT:${PORT}`);
});