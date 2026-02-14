import { Request, Response } from "express";
import { getTurfs } from "./turf.service";

export const getTurfsController = async (_: Request, res: Response) => {
  res.json(await getTurfs());
};
