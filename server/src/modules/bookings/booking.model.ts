import { Schema, model, Types } from "mongoose";

const bookingSchema = new Schema(
  {
    turfId: Types.ObjectId,
    date: String,
    startTime: String,
    endTime: String,
    status: {
      type: String,
      enum: ["LOCKED", "CONFIRMED", "CANCELLED"]
    },
    lockExpiresAt: Date
  },
  { timestamps: true }
);

export const Booking = model("Booking", bookingSchema);
