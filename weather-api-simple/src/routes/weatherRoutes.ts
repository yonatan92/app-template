import { Router, Request, Response } from "express";
import { WeatherDataController } from "../controllers/WeatherDataController";

const router = Router();
const weatherDataController = new WeatherDataController();

// Weather data endpoint - mounted under /weather
router.get("/", async (req: Request, res: Response, next) => {
  try {
    await weatherDataController.getWeatherData(req, res);
  } catch (error) {
    next(error);
  }
});

export { router as weatherRoutes };
