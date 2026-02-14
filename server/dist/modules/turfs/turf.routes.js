"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const turf_controller_1 = require("./turf.controller");
const router = (0, express_1.Router)();
router.get("/", turf_controller_1.listTurfsController);
router.get("/nearby", turf_controller_1.nearbyTurfsController);
exports.default = router;
