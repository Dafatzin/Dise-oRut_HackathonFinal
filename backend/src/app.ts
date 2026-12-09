
import express from "express";
import cors from "cors";

import healthRoutes from "./modules/health/health.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/v1/health", healthRoutes);

export default app;
