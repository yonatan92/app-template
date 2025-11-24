"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.routes = void 0;
const express_1 = require("express");
const weatherRoutes_1 = require("./weatherRoutes");
const healthRoutes_1 = require("./healthRoutes");
const router = (0, express_1.Router)();
exports.routes = router;
// Mount routes
router.use("/", healthRoutes_1.healthRoutes);
router.use("/weather", weatherRoutes_1.weatherRoutes);
