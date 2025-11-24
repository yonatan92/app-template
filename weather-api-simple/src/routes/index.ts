import { Router } from "express";
import { weatherRoutes } from "./weatherRoutes";
import { healthRoutes } from "./healthRoutes";

const router = Router();

// Mount routes
router.use("/", healthRoutes);
router.use("/weather", weatherRoutes);

export { router as routes };
