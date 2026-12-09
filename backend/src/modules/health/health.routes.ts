
import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Route Planner API is running",
    timestamp: new Date().toISOString()
  });
});

export default router;
