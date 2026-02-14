"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginController = exports.signupController = void 0;
const auth_service_1 = require("./auth.service");
const signupController = async (req, res) => {
    const token = await (0, auth_service_1.signup)(req.body);
    res.json({ token });
};
exports.signupController = signupController;
const loginController = async (req, res) => {
    const token = await (0, auth_service_1.login)(req.body.email, req.body.password);
    res.json({ token });
};
exports.loginController = loginController;
