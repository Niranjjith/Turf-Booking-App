"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nearbyTurfsController = exports.listTurfsController = void 0;
const turf_service_1 = require("./turf.service");
const listTurfsController = async (_req, res) => {
    const turfs = await (0, turf_service_1.getAllTurfs)();
    res.json(turfs);
};
exports.listTurfsController = listTurfsController;
const nearbyTurfsController = async (req, res) => {
    const { lat, lng } = req.query;
    const turfs = await (0, turf_service_1.getNearbyTurfs)(Number(lat), Number(lng));
    res.json(turfs);
};
exports.nearbyTurfsController = nearbyTurfsController;
