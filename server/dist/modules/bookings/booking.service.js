"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmBooking = exports.listBookings = void 0;
const booking_model_1 = require("./booking.model");
const listBookings = async () => {
    return booking_model_1.Booking.find()
        .populate("turfId", "name location pricePerHour")
        .sort({ createdAt: -1 })
        .lean();
};
exports.listBookings = listBookings;
const confirmBooking = async (bookingId, data) => {
    const booking = await booking_model_1.Booking.findById(bookingId);
    if (!booking)
        throw new Error("Booking not found");
    if (booking.status !== "LOCKED")
        throw new Error("Booking already confirmed or cancelled");
    booking.status = "CONFIRMED";
    booking.paymentMethod = data.paymentMethod;
    booking.amount = data.amount;
    await booking.save();
    return booking;
};
exports.confirmBooking = confirmBooking;
