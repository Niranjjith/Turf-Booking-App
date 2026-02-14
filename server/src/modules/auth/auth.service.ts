import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env } from "../../config/env";

export const login = async (email: string, password: string) => {
  // HARD-CODED USER FOR NOW
  if (email !== "admin@test.com") throw new Error("Invalid credentials");

  const isValid = await bcrypt.compare(password, bcrypt.hashSync("admin123", 10));
  if (!isValid) throw new Error("Invalid credentials");

  return jwt.sign({ email, role: "ADMIN" }, env.JWT_SECRET, {
    expiresIn: "1d"
  });
};
