"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorCodes = void 0;
var ErrorCodes;
(function (ErrorCodes) {
    ErrorCodes["INVALID_INPUT"] = "INVALID_INPUT";
    ErrorCodes["WEATHER_API_ERROR_GET_WEATHER_DATA"] = "WEATHER_API_ERROR_GET_WEATHER_DATA";
    ErrorCodes["LOCATION_NOT_FOUND"] = "LOCATION_NOT_FOUND";
    ErrorCodes["API_KEY_INVALID"] = "API_KEY_INVALID";
    ErrorCodes["RATE_LIMIT_EXCEEDED"] = "RATE_LIMIT_EXCEEDED";
    ErrorCodes["NETWORK_ERROR"] = "NETWORK_ERROR";
})(ErrorCodes || (exports.ErrorCodes = ErrorCodes = {}));
