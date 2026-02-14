"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const env_1 = require("./config/env");
const seed_1 = require("./config/seed");
(async () => {
    await (0, db_1.connectDB)();
    await (0, seed_1.seed)();
    app_1.default.listen(env_1.env.PORT, () => console.log(`🚀 Server running on port ${env_1.env.PORT}`));
})();
