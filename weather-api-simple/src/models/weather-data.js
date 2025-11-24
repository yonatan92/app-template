"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherData = void 0;
class WeatherData {
    constructor(data) {
        this.temperature = 0;
        this.humidity = 0;
        this.windSpeed = 0;
        this.precipitationProbability = 0;
        this.weatherCode = 0;
        this.uvIndex = 0;
        Object.assign(this, data);
    }
    static parseObjectFromApiResponse(apiResponse) {
        var _a, _b;
        const path = "WeatherData/parseObjectFromApiResponse";
        console.info(`${path} - start`, { apiResponse });
        try {
            if (!apiResponse) {
                throw new Error("API response is null or undefined");
            }
            // Handle different API response formats
            let values = {};
            if (apiResponse.current) {
                // WeatherAPI format
                values = {
                    temperature: apiResponse.current.temp_c || 0,
                    humidity: apiResponse.current.humidity || 0,
                    windSpeed: apiResponse.current.wind_kph || 0,
                    precipitationProbability: apiResponse.current.precip_mm || 0,
                    weatherCode: ((_a = apiResponse.current.condition) === null || _a === void 0 ? void 0 : _a.code) || 0,
                    uvIndex: apiResponse.current.uv || 0,
                };
            }
            else if ((_b = apiResponse.data) === null || _b === void 0 ? void 0 : _b.values) {
                // Generic API format
                values = apiResponse.data.values;
            }
            else {
                // Fallback: try to extract directly from response
                values = {
                    temperature: apiResponse.temperature || 0,
                    humidity: apiResponse.humidity || 0,
                    windSpeed: apiResponse.windSpeed || 0,
                    precipitationProbability: apiResponse.precipitationProbability || 0,
                    weatherCode: apiResponse.weatherCode || 0,
                    uvIndex: apiResponse.uvIndex || 0,
                };
            }
            console.info(`${path} - mapping values`, { values });
            const weatherData = new WeatherData({
                temperature: parseFloat(values.temperature) || 0,
                humidity: parseFloat(values.humidity) || 0,
                windSpeed: parseFloat(values.windSpeed) || 0,
                precipitationProbability: parseFloat(values.precipitationProbability) || 0,
                weatherCode: parseInt(values.weatherCode) || 0,
                uvIndex: parseFloat(values.uvIndex) || 0,
            });
            console.info(`${path} - end`, { weatherData });
            return weatherData;
        }
        catch (error) {
            console.error(`${path} - error`, error);
            // Return default weather data on parsing failure
            const defaultWeatherData = new WeatherData({
                temperature: 20,
                humidity: 50,
                windSpeed: 5,
                precipitationProbability: 0,
                weatherCode: 1000,
                uvIndex: 5,
            });
            console.warn(`${path} - returning default data due to parsing error`, {
                defaultWeatherData,
            });
            return defaultWeatherData;
        }
    }
    static parseObjectToResponse(weatherData) {
        const path = "WeatherData/parseObjectToResponse";
        console.info(`${path} - start`, { weatherData });
        try {
            if (!weatherData) {
                throw new Error("Weather data is null or undefined");
            }
            const response = {
                temperature: typeof weatherData.temperature === "number"
                    ? weatherData.temperature
                    : 0,
                humidity: typeof weatherData.humidity === "number" ? weatherData.humidity : 0,
                windSpeed: typeof weatherData.windSpeed === "number" ? weatherData.windSpeed : 0,
                precipitationProbability: typeof weatherData.precipitationProbability === "number"
                    ? weatherData.precipitationProbability
                    : 0,
                weatherCode: typeof weatherData.weatherCode === "number"
                    ? weatherData.weatherCode
                    : 0,
                uvIndex: typeof weatherData.uvIndex === "number" ? weatherData.uvIndex : 0,
            };
            console.info(`${path} - end`, { response });
            return response;
        }
        catch (error) {
            console.error(`${path} - error`, error);
            // Return default response on formatting failure
            const defaultResponse = {
                temperature: 20,
                humidity: 50,
                windSpeed: 5,
                precipitationProbability: 0,
                weatherCode: 1000,
                uvIndex: 5,
                error: "Failed to format weather data - using defaults",
            };
            console.warn(`${path} - returning default response due to formatting error`, { defaultResponse });
            return defaultResponse;
        }
    }
}
exports.WeatherData = WeatherData;
