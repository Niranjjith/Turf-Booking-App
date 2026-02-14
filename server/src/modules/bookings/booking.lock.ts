import { Booking } from "./booking.model";

export const lockSlot = async (data: any) => {
  const exists = await Booking.findOne({
    turfId: data.turfId,
    date: data.date,
    startTime: data.startTime,
    status: { $in: ["LOCKED", "CONFIRMED"] }
  });

  if (exists) throw new Error("Slot already booked");

  return Booking.create({
    ...data,
    status: "LOCKED",
    lockExpiresAt: new Date(Date.now() + 5 * 60 * 1000)
  });
};
