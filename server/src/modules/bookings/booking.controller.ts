import { Request, Response } from "express";
import { lockSlot } from "./booking.lock";

export const lockBookingController = async (req: Request, res: Response) => {
  const booking = await lockSlot(req.body);
  res.json(booking);
};
