import { Router } from "express";
import { getTurfsController } from "./turf.controller";

const router = Router();
router.get("/", getTurfsController);

export default router;
