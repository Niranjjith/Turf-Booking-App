"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./modules/auth/auth.routes"));
const turf_routes_1 = __importDefault(require("./modules/turfs/turf.routes"));
const booking_routes_1 = __importDefault(require("./modules/bookings/booking.routes"));
const router = (0, express_1.Router)();
router.use("/auth", auth_routes_1.default);
router.use("/turfs", turf_routes_1.default);
router.use("/bookings", booking_routes_1.default);
exports.default = router;
