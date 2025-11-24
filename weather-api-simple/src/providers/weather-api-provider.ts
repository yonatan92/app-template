import { makeRequest, makeDummyRequest } from "../utils/api-util";
import { LOG } from "../decorators";

export class WeatherApiProvider {
  private readonly mockApiUrl = "https://api.weatherapi.com/v1/current.json"; // Mock URL for demo
  private readonly apiKey = process.env.WEATHER_API_KEY || "demo_key";

  @LOG
  async fetchWeatherData(lat: string, lon: string, city: string): Promise<any> {
    try {
      // Input validation
      if (!lat && !lon && !city) {
        throw new Error(
          "Either city or coordinates (lat, lon) must be provided"
        );
      }

      if (!city && (!lat || !lon)) {
        throw new Error(
          "Both latitude and longitude must be provided when city is not specified"
        );
      }

      // For demo purposes, we'll simulate the API call but with mock data
      // In production, you would use the real API URL and parameters
      const queryParam = city ? `q=${city}` : `q=${lat},${lon}`;
      const url = `${this.mockApiUrl}?key=${this.apiKey}&${queryParam}&aqi=no`;

      // Use makeDummyRequest to simulate the API call with realistic mock data
      const response = await makeDummyRequest("GET", url, {
        lat,
        lon,
        city,
        q: queryParam,
      });

      if (!response) {
        throw new Error("No response received from weather API");
      }

      return response;
    } catch (error) {
      console.error(`WeatherApiProvider/fetchWeatherData - error`, error);
      throw new Error(
        `Weather API provider error: ${
          error instanceof Error ? error.message : "Unknown API error"
        }`
      );
    }
  }
}
