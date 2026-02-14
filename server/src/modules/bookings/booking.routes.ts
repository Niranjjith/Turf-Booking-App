import { Router } from "express";
import { lockBookingController, listBookingsController, confirmBookingController } from "./booking.controller";

const router = Router();
router.get("/", listBookingsController);
router.post("/lock", lockBookingController);
router.post("/confirm/:id", confirmBookingController);

export default router;
