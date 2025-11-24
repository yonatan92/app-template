import { Router, Request, Response } from "express";

const router = Router();

// Health check endpoint
router.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "weather-api",
    version: "1.0.0",
  });
});

export { router as healthRoutes };
