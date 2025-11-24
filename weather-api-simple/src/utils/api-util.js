"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeDummyRequest = exports.makeRequest = void 0;
const axios_1 = __importDefault(require("axios"));
const makeRequest = (method_1, url_1, ...args_1) => __awaiter(void 0, [method_1, url_1, ...args_1], void 0, function* (method, url, body = undefined, headers = {}, resolveWithFullResponse = false, customOptions = {}) {
    const fnName = "ApiUtil/makeRequest";
    console.info(`${fnName} - start`);
    console.info(`${fnName} - input params:`, {
        url,
        body,
        headers,
        resolveWithFullResponse,
        customOptions,
    });
    const requestHeaders = Object.assign({ "Content-Type": "application/json" }, headers);
    const options = Object.assign({ method,
        url, headers: requestHeaders, data: body }, customOptions);
    try {
        console.info(`${fnName} - calling axios`);
        const response = yield (0, axios_1.default)(options);
        console.info(`${fnName} - end`, resolveWithFullResponse ? response : response.data);
        return resolveWithFullResponse ? response : response.data;
    }
    catch (err) {
        console.error(`${fnName} - error`, err);
        return Promise.reject(err);
    }
});
exports.makeRequest = makeRequest;
const makeDummyRequest = (method_1, url_1, ...args_1) => __awaiter(void 0, [method_1, url_1, ...args_1], void 0, function* (method, url, body = undefined, headers = {}, mockData) {
    const fnName = "ApiUtil/makeDummyRequest";
    console.info(`${fnName} - start`);
    console.info(`${fnName} - simulating API call with params:`, {
        method,
        url,
        body,
        headers,
    });
    try {
        // Input validation
        if (!url || typeof url !== "string") {
            throw new Error("Invalid URL provided");
        }
        if (!method ||
            !["GET", "POST", "PUT", "DELETE", "PATCH"].includes(method.toUpperCase())) {
            throw new Error("Invalid HTTP method provided");
        }
        // Simulate network delay
        const delay = Math.random() * 1000 + 200; // 200-1200ms
        yield new Promise((resolve) => setTimeout(resolve, delay));
        // Return provided mock data or generate default mock data
        const response = mockData || generateDefaultMockData(url, body);
        if (!response) {
            throw new Error("Failed to generate mock response");
        }
        console.info(`${fnName} - end`, { response });
        return response;
    }
    catch (error) {
        console.error(`${fnName} - error`, error);
        throw new Error(`Dummy request failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    }
});
exports.makeDummyRequest = makeDummyRequest;
/**
 * Generate default mock data based on the URL pattern
 */
const generateDefaultMockData = (url, body) => {
    try {
        if (url.includes("weather") || url.includes("current")) {
            return generateMockWeatherData(body);
        }
        // Default generic mock response
        return {
            success: true,
            timestamp: new Date().toISOString(),
            data: { message: "Mock API response" },
        };
    }
    catch (error) {
        console.error("Error generating mock data:", error);
        // Return a basic fallback response
        return {
            success: false,
            error: "Failed to generate mock data",
            timestamp: new Date().toISOString(),
        };
    }
};
/**
 * Generate mock weather API response
 */
const generateMockWeatherData = (params) => {
    try {
        const { lat, lon, city, q } = params || {};
        const location = city || q || `${lat || 40.7128}, ${lon || -74.006}`;
        const mockData = {
            location: {
                name: typeof location === "string" ? location : location.toString(),
                region: "Mock Region",
                country: "Mock Country",
                lat: parseFloat(lat) || 40.7128,
                lon: parseFloat(lon) || -74.006,
                tz_id: "America/New_York",
                localtime_epoch: Math.floor(Date.now() / 1000),
                localtime: new Date().toISOString().slice(0, 16).replace("T", " "),
            },
            current: {
                last_updated_epoch: Math.floor(Date.now() / 1000),
                last_updated: new Date().toISOString().slice(0, 16).replace("T", " "),
                temp_c: Math.floor(Math.random() * 35) + 5, // Random temp between 5-40°C
                temp_f: 0, // Will be calculated
                is_day: Math.random() > 0.5 ? 1 : 0,
                condition: {
                    text: ["Sunny", "Cloudy", "Partly cloudy", "Rainy", "Clear"][Math.floor(Math.random() * 5)],
                    icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
                    code: 1000 + Math.floor(Math.random() * 100),
                },
                wind_mph: Math.floor(Math.random() * 20) + 3, // Random wind 3-23 mph
                wind_kph: 0, // Will be calculated
                wind_degree: Math.floor(Math.random() * 360),
                wind_dir: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"][Math.floor(Math.random() * 8)],
                pressure_mb: Math.floor(Math.random() * 50) + 1000, // Random pressure 1000-1050 mb
                pressure_in: 0, // Will be calculated
                precip_mm: Math.random() * 5, // Random precipitation 0-5mm
                precip_in: 0, // Will be calculated
                humidity: Math.floor(Math.random() * 60) + 40, // Random humidity 40-100%
                cloud: Math.floor(Math.random() * 100), // Random cloud cover 0-100%
                feelslike_c: 0, // Will be calculated
                feelslike_f: 0, // Will be calculated
                vis_km: Math.floor(Math.random() * 15) + 5, // Random visibility 5-20 km
                vis_miles: 0, // Will be calculated
                uv: Math.floor(Math.random() * 10) + 1, // Random UV index 1-10
                gust_mph: Math.floor(Math.random() * 25) + 5, // Random gust 5-30 mph
                gust_kph: 0, // Will be calculated
            },
        };
        // Calculate derived values
        const current = mockData.current;
        current.temp_f = Math.round((current.temp_c * 9) / 5 + 32);
        current.wind_kph = Math.round(current.wind_mph * 1.60934);
        current.pressure_in = Math.round(current.pressure_mb * 0.02953 * 100) / 100;
        current.precip_in = Math.round(current.precip_mm * 0.0393701 * 100) / 100;
        current.feelslike_c = current.temp_c + Math.floor(Math.random() * 6) - 3; // ±3°C
        current.feelslike_f = Math.round((current.feelslike_c * 9) / 5 + 32);
        current.vis_miles = Math.round(current.vis_km * 0.621371 * 10) / 10;
        current.gust_kph = Math.round(current.gust_mph * 1.60934);
        return mockData;
    }
    catch (error) {
        console.error("Error generating mock weather data:", error);
        // Return a basic weather fallback
        return {
            location: {
                name: "Unknown Location",
                region: "Unknown Region",
                country: "Unknown Country",
                lat: 0,
                lon: 0,
                tz_id: "UTC",
                localtime_epoch: Math.floor(Date.now() / 1000),
                localtime: new Date().toISOString().slice(0, 16).replace("T", " "),
            },
            current: {
                last_updated_epoch: Math.floor(Date.now() / 1000),
                last_updated: new Date().toISOString().slice(0, 16).replace("T", " "),
                temp_c: 20,
                temp_f: 68,
                is_day: 1,
                condition: {
                    text: "Unknown",
                    icon: "//cdn.weatherapi.com/weather/64x64/day/116.png",
                    code: 1000,
                },
                wind_mph: 5,
                wind_kph: 8,
                wind_degree: 180,
                wind_dir: "S",
                pressure_mb: 1013,
                pressure_in: 29.91,
                precip_mm: 0,
                precip_in: 0,
                humidity: 50,
                cloud: 0,
                feelslike_c: 20,
                feelslike_f: 68,
                vis_km: 10,
                vis_miles: 6.2,
                uv: 5,
                gust_mph: 7,
                gust_kph: 11,
            },
            error: "Fallback weather data due to generation error",
        };
    }
};
