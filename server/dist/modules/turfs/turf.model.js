"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Turf = void 0;
const mongoose_1 = require("mongoose");
const turfSchema = new mongoose_1.Schema({
    name: String,
    location: String,
    pricePerHour: Number,
    geo: {
        type: {
            type: String,
            enum: ["Point"],
            default: "Point"
        },
        coordinates: {
            type: [Number], // [lng, lat]
            required: true
        }
    }
}, { timestamps: true });
turfSchema.index({ geo: "2dsphere" });
exports.Turf = (0, mongoose_1.model)("Turf", turfSchema);
