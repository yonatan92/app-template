import { WeatherApiProvider } from "../../providers/weather-api-provider";
import { WeatherData } from "../../models/weather-data";
import { LOG } from "../../decorators";

export class WeatherApiService {
  private _weatherApiProvider: WeatherApiProvider | null = null;

  protected get weatherApiProvider(): WeatherApiProvider {
    if (!this._weatherApiProvider) {
      this._weatherApiProvider = new WeatherApiProvider();
    }
    return this._weatherApiProvider;
  }

  @LOG
  async getWeatherData(
    lat: string,
    lon: string,
    city: string
  ): Promise<WeatherData> {
    try {
      const weatherData = await this.weatherApiProvider.fetchWeatherData(
        lat,
        lon,
        city
      );

      if (!weatherData) {
        throw new Error("No weather data received from provider");
      }

      const parsedResponse =
        WeatherData.parseObjectFromApiResponse(weatherData);

      if (!parsedResponse) {
        throw new Error("Failed to parse weather data response");
      }

      return parsedResponse;
    } catch (error) {
      console.error(`WeatherApiService/getWeatherData - error`, error);
      throw new Error(
        `Weather API service error: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  }
}
