import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import reportRoutes from "./routes/reports.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

await mongoose.connect(process.env.MONGO_URI);
console.log("MongoDB connected");

app.use("/api/reports", reportRoutes);

app.listen(3001, () =>
  console.log("🚀 Backend running on http://localhost:3001")
);
