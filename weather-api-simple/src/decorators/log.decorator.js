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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOG = LOG;
/**
 * LOG decorator that automatically logs function start and end with the specified format
 * Usage: @LOG on any method
 */
function LOG(target, propertyName, descriptor) {
    const originalMethod = descriptor.value;
    const className = target.constructor.name;
    descriptor.value = function (...args) {
        return __awaiter(this, void 0, void 0, function* () {
            const path = `${className}/${propertyName}`;
            // Log start with arguments (filter out undefined values)
            const logArgs = {};
            if (args.length > 0) {
                // Try to map common parameter names based on function signature
                const argNames = getParameterNames(originalMethod);
                argNames.forEach((name, index) => {
                    if (args[index] !== undefined) {
                        logArgs[name] = args[index];
                    }
                });
            }
            console.info(`${path} - start`, logArgs);
            try {
                // Call the original method
                const result = yield originalMethod.apply(this, args);
                // Log end with result
                const logResult = result !== undefined ? { result } : {};
                console.info(`${path} - end`, logResult);
                return result;
            }
            catch (error) {
                console.error(`${path} - error`, error);
                throw error;
            }
        });
    };
    return descriptor;
}
/**
 * Helper function to extract parameter names from function
 */
function getParameterNames(func) {
    const funcStr = func.toString();
    const match = funcStr.match(/\(([^)]*)\)/);
    if (!match || !match[1])
        return [];
    return match[1]
        .split(",")
        .map((param) => param.trim().split(/[=\s]/)[0])
        .filter((name) => name && name !== "...");
}
