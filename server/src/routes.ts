import { Router } from "express";
import authRoutes from "./modules/auth/auth.routes";
import turfRoutes from "./modules/turfs/turf.routes";
import bookingRoutes from "./modules/bookings/booking.routes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/turfs", turfRoutes);
router.use("/bookings", bookingRoutes);

export default router;
