"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const booking_controller_1 = require("./booking.controller");
const router = (0, express_1.Router)();
router.get("/", booking_controller_1.listBookingsController);
router.post("/lock", booking_controller_1.lockBookingController);
router.post("/confirm/:id", booking_controller_1.confirmBookingController);
exports.default = router;
