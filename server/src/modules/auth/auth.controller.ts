import { Request, Response } from "express";
import { signup, login } from "./auth.service";

export const signupController = async (req: Request, res: Response) => {
  const token = await signup(req.body);
  res.json({ token });
};

export const loginController = async (req: Request, res: Response) => {
  const token = await login(req.body.email, req.body.password);
  res.json({ token });
};
