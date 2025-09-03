import express from "express";
import dotenv from "dotenv";
import { connectDatabase } from "./config/database.js";
import authRoutes from "./app/routes/authRoutes.js";
import customerRoutes from "./app/routes/customerRoutes.js";
import caseRoutes from "./app/routes/caseRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

await connectDatabase(); // ✅ ensures DB connection before routes

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/cases", caseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
