import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

app.use("/auth", authRoutes);

app.listen(4000, () =>
  console.log("🚀 API running on http://localhost:4000")
);
