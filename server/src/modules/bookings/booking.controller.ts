import { Request, Response } from "express";
import { lockSlot } from "./booking.lock";
import { listBookings, confirmBooking } from "./booking.service";

export const lockBookingController = async (req: Request, res: Response) => {
  const booking = await lockSlot(req.body);
  res.json(booking);
};

export const listBookingsController = async (req: Request, res: Response) => {
  const email = req.query.email as string | undefined;
  const bookings = await listBookings(email);
  res.json(bookings);
};

export const confirmBookingController = async (req: Request, res: Response) => {
  const booking = await confirmBooking(req.params.id, req.body);
  res.json(booking);
};
