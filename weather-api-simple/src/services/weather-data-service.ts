import { WeatherApiService } from "./api/weather-api-service";
import { LOG } from "../decorators";

export class WeatherDataService {
  private _weatherApiService: WeatherApiService | null = null;

  protected get weatherApiService(): WeatherApiService {
    if (!this._weatherApiService) {
      this._weatherApiService = new WeatherApiService();
    }
    return this._weatherApiService;
  }

  @LOG
  async getWeatherData(lat: string, lon: string, city: string): Promise<any> {
    try {
      const weatherData = await this.weatherApiService.getWeatherData(
        lat,
        lon,
        city
      );
      return weatherData;
    } catch (error) {
      console.error(`WeatherDataService/getWeatherData - error`, error);
      throw new Error(
        `Failed to get weather data: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }
}
