import { Request, Response } from "express";
import { getNearbyTurfs, getAllTurfs } from "./turf.service";

export const listTurfsController = async (_req: Request, res: Response) => {
  const turfs = await getAllTurfs();
  res.json(turfs);
};

export const nearbyTurfsController = async (req: Request, res: Response) => {
  const { lat, lng } = req.query;
  const turfs = await getNearbyTurfs(Number(lat), Number(lng));
  res.json(turfs);
};
