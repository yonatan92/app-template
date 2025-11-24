import { ErrorCodes } from "../models/error-codes";
import { WeatherDataService } from "../services/weather-data-service";
import { WeatherData } from "../models/weather-data";
import { Request, Response } from "express";
import { LOG } from "../decorators";

export class WeatherDataController {
  private _weatherDataService!: WeatherDataService;

  private get weatherDataService(): WeatherDataService {
    if (!this._weatherDataService) {
      this._weatherDataService = new WeatherDataService();
    }
    return this._weatherDataService;
  }

  @LOG
  async getWeatherData(req: Request, res: Response) {
    const { lat, lon, city } = req.query;

    // Input validation: must provide city or (lat and lon)
    if ((!city || city === "") && (!lat || lat === "" || !lon || lon === "")) {
      return res.status(400).json({
        error: ErrorCodes.INVALID_INPUT,
        message: "You must provide either a city or both lat and lon.",
      });
    }

    try {
      const weatherData = await this.weatherDataService.getWeatherData(
        lat as string,
        lon as string,
        city as string
      );

      const parsedResult = WeatherData.parseObjectToResponse(weatherData);
      return res.json(parsedResult);
    } catch (err) {
      console.error(`WeatherDataController/getWeatherData - error`, err);
      return res.status(500).json({
        error: ErrorCodes.WEATHER_API_ERROR_GET_WEATHER_DATA,
        message: "Failed to fetch weather data",
      });
    }
  }
}
