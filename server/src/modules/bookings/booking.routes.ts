import { Router } from "express";
import { lockBookingController } from "./booking.controller";

const router = Router();
router.post("/lock", lockBookingController);

export default router;
