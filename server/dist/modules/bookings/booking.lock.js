"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lockSlot = void 0;
const booking_model_1 = require("./booking.model");
const lockSlot = async (data) => {
    const exists = await booking_model_1.Booking.findOne({
        turfId: data.turfId,
        date: data.date,
        startTime: data.startTime,
        status: { $in: ["LOCKED", "CONFIRMED"] },
    });
    if (exists)
        throw new Error("Slot already booked");
    return booking_model_1.Booking.create({
        ...data,
        status: "LOCKED",
        lockExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
    });
};
exports.lockSlot = lockSlot;
