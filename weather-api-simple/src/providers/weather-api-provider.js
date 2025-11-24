"use strict";
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherApiProvider = void 0;
const api_util_1 = require("../utils/api-util");
const decorators_1 = require("../decorators");
let WeatherApiProvider = (() => {
    var _a;
    let _instanceExtraInitializers = [];
    let _fetchWeatherData_decorators;
    return _a = class WeatherApiProvider {
            constructor() {
                this.mockApiUrl = (__runInitializers(this, _instanceExtraInitializers), "https://api.weatherapi.com/v1/current.json"); // Mock URL for demo
                this.apiKey = process.env.WEATHER_API_KEY || "demo_key";
            }
            fetchWeatherData(lat, lon, city) {
                return __awaiter(this, void 0, void 0, function* () {
                    try {
                        // Input validation
                        if (!lat && !lon && !city) {
                            throw new Error("Either city or coordinates (lat, lon) must be provided");
                        }
                        if (!city && (!lat || !lon)) {
                            throw new Error("Both latitude and longitude must be provided when city is not specified");
                        }
                        // For demo purposes, we'll simulate the API call but with mock data
                        // In production, you would use the real API URL and parameters
                        const queryParam = city ? `q=${city}` : `q=${lat},${lon}`;
                        const url = `${this.mockApiUrl}?key=${this.apiKey}&${queryParam}&aqi=no`;
                        // Use makeDummyRequest to simulate the API call with realistic mock data
                        const response = yield (0, api_util_1.makeDummyRequest)("GET", url, {
                            lat,
                            lon,
                            city,
                            q: queryParam,
                        });
                        if (!response) {
                            throw new Error("No response received from weather API");
                        }
                        return response;
                    }
                    catch (error) {
                        console.error(`WeatherApiProvider/fetchWeatherData - error`, error);
                        throw new Error(`Weather API provider error: ${error instanceof Error ? error.message : "Unknown API error"}`);
                    }
                });
            }
        },
        (() => {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _fetchWeatherData_decorators = [decorators_1.LOG];
            __esDecorate(_a, null, _fetchWeatherData_decorators, { kind: "method", name: "fetchWeatherData", static: false, private: false, access: { has: obj => "fetchWeatherData" in obj, get: obj => obj.fetchWeatherData }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
})();
exports.WeatherApiProvider = WeatherApiProvider;
