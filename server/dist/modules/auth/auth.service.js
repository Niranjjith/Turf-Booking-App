"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.signup = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../users/user.model");
const env_1 = require("../../config/env");
const signup = async (data) => {
    const exists = await user_model_1.User.findOne({ email: data.email });
    if (exists)
        throw new Error("User already exists");
    const hashed = await bcryptjs_1.default.hash(data.password, 10);
    const user = await user_model_1.User.create({ ...data, password: hashed });
    return jsonwebtoken_1.default.sign({ id: user._id }, env_1.env.JWT_SECRET, { expiresIn: "7d" });
};
exports.signup = signup;
const login = async (email, password) => {
    const user = await user_model_1.User.findOne({ email });
    if (!user)
        throw new Error("Invalid credentials");
    const ok = await bcryptjs_1.default.compare(password, user.password);
    if (!ok)
        throw new Error("Invalid credentials");
    return jsonwebtoken_1.default.sign({ id: user._id }, env_1.env.JWT_SECRET, { expiresIn: "7d" });
};
exports.login = login;
