import { Booking } from "./booking.model";
import { Types } from "mongoose";

export const listBookings = async (email?: string) => {
  const q = email ? { userEmail: email } : {};
  return Booking.find(q)
    .populate("turfId", "name location pricePerHour")
    .sort({ createdAt: -1 })
    .lean();
};

export const confirmBooking = async (
  bookingId: string,
  data: { paymentMethod: string; amount: number }
) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw new Error("Booking not found");
  if (booking.status !== "LOCKED") throw new Error("Booking already confirmed or cancelled");

  booking.status = "CONFIRMED";
  booking.paymentMethod = data.paymentMethod as "CASH" | "UPI" | "CARD" | "ONLINE";
  booking.amount = data.amount;
  await booking.save();
  return booking;
};
