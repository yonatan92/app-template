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
exports.WeatherApiService = void 0;
const weather_api_provider_1 = require("../../providers/weather-api-provider");
const weather_data_1 = require("../../models/weather-data");
const decorators_1 = require("../../decorators");
let WeatherApiService = (() => {
    var _a;
    let _instanceExtraInitializers = [];
    let _getWeatherData_decorators;
    return _a = class WeatherApiService {
            constructor() {
                this._weatherApiProvider = (__runInitializers(this, _instanceExtraInitializers), null);
            }
            get weatherApiProvider() {
                if (!this._weatherApiProvider) {
                    this._weatherApiProvider = new weather_api_provider_1.WeatherApiProvider();
                }
                return this._weatherApiProvider;
            }
            getWeatherData(lat, lon, city) {
                return __awaiter(this, void 0, void 0, function* () {
                    try {
                        const weatherData = yield this.weatherApiProvider.fetchWeatherData(lat, lon, city);
                        if (!weatherData) {
                            throw new Error("No weather data received from provider");
                        }
                        const parsedResponse = weather_data_1.WeatherData.parseObjectFromApiResponse(weatherData);
                        if (!parsedResponse) {
                            throw new Error("Failed to parse weather data response");
                        }
                        return parsedResponse;
                    }
                    catch (error) {
                        console.error(`WeatherApiService/getWeatherData - error`, error);
                        throw new Error(`Weather API service error: ${error instanceof Error ? error.message : "Unknown error"}`);
                    }
                });
            }
        },
        (() => {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _getWeatherData_decorators = [decorators_1.LOG];
            __esDecorate(_a, null, _getWeatherData_decorators, { kind: "method", name: "getWeatherData", static: false, private: false, access: { has: obj => "getWeatherData" in obj, get: obj => obj.getWeatherData }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
})();
exports.WeatherApiService = WeatherApiService;
