import { Request, Response } from "express";
import { loginSchema } from "./auth.schema";
import { login } from "./auth.service";

export const loginController = async (req: Request, res: Response) => {
  const data = loginSchema.parse(req.body);
  const token = await login(data.email, data.password);
  res.json({ token });
};
