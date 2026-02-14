import { Router } from "express";
import { nearbyTurfsController, listTurfsController } from "./turf.controller";

const router = Router();

router.get("/", listTurfsController);
router.get("/nearby", nearbyTurfsController);

export default router;
