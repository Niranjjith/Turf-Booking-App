"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmBookingController = exports.listBookingsController = exports.lockBookingController = void 0;
const booking_lock_1 = require("./booking.lock");
const booking_service_1 = require("./booking.service");
const lockBookingController = async (req, res) => {
    const booking = await (0, booking_lock_1.lockSlot)(req.body);
    res.json(booking);
};
exports.lockBookingController = lockBookingController;
const listBookingsController = async (_req, res) => {
    const bookings = await (0, booking_service_1.listBookings)();
    res.json(bookings);
};
exports.listBookingsController = listBookingsController;
const confirmBookingController = async (req, res) => {
    const booking = await (0, booking_service_1.confirmBooking)(req.params.id, req.body);
    res.json(booking);
};
exports.confirmBookingController = confirmBookingController;
