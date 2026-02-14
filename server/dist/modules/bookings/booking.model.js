"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Booking = void 0;
const mongoose_1 = require("mongoose");
const bookingSchema = new mongoose_1.Schema({
    turfId: { type: mongoose_1.Types.ObjectId, ref: "Turf", required: true },
    userId: { type: mongoose_1.Types.ObjectId, ref: "User" },
    userName: String,
    userEmail: String,
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    status: {
        type: String,
        enum: ["LOCKED", "CONFIRMED", "CANCELLED"],
        default: "LOCKED",
    },
    paymentMethod: { type: String, enum: ["CASH", "UPI", "CARD", "ONLINE"], default: "CASH" },
    amount: Number,
    lockExpiresAt: Date,
}, { timestamps: true });
exports.Booking = (0, mongoose_1.model)("Booking", bookingSchema);
