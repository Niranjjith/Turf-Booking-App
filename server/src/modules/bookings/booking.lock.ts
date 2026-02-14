import { Booking } from "./booking.model";

export const lockSlot = async (data: {
  turfId: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
  userPhone?: string;
  date: string;
  startTime: string;
  endTime: string;
}) => {
  const exists = await Booking.findOne({
    turfId: data.turfId,
    date: data.date,
    startTime: data.startTime,
    status: { $in: ["LOCKED", "CONFIRMED"] },
  });

  if (exists) throw new Error("Slot already booked");

  return Booking.create({
    ...data,
    status: "LOCKED",
    lockExpiresAt: new Date(Date.now() + 15 * 60 * 1000),
  });
};
