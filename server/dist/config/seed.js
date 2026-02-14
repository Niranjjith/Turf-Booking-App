"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seed = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../modules/users/user.model");
const turf_model_1 = require("../modules/turfs/turf.model");
const seed = async () => {
    const adminExists = await user_model_1.User.findOne({ email: "admin@gmail.com" });
    if (!adminExists) {
        const hash = await bcryptjs_1.default.hash("123456", 10);
        await user_model_1.User.create({
            name: "Admin",
            email: "admin@gmail.com",
            password: hash,
        });
        console.log("✅ Admin user created (admin@gmail.com / 123456)");
    }
    const nilgiriExists = await turf_model_1.Turf.findOne({ name: /nilgiri/i });
    if (!nilgiriExists) {
        await turf_model_1.Turf.create({
            name: "Nilgiri College Turf",
            location: "Nilgiri College, The Nilgiris",
            pricePerHour: 500,
            geo: {
                type: "Point",
                coordinates: [76.6959, 11.4086],
            },
        });
        console.log("✅ Nilgiri College Turf added");
    }
};
exports.seed = seed;
