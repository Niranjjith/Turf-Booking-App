import { Schema, model, Types } from "mongoose";

const bookingSchema = new Schema(
  {
    turfId: { type: Types.ObjectId, ref: "Turf", required: true },
    userId: { type: Types.ObjectId, ref: "User" },
    userName: String,
    userEmail: String,
    userPhone: String,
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
  },
  { timestamps: true }
);

export const Booking = model("Booking", bookingSchema);
