"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNearbyTurfs = exports.getAllTurfs = void 0;
const turf_model_1 = require("./turf.model");
const getAllTurfs = async () => {
    return turf_model_1.Turf.find().lean();
};
exports.getAllTurfs = getAllTurfs;
const getNearbyTurfs = async (lat, lng) => {
    return turf_model_1.Turf.find({
        geo: {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [lng, lat]
                },
                $maxDistance: 5000 // 5 km
            }
        }
    });
};
exports.getNearbyTurfs = getNearbyTurfs;
