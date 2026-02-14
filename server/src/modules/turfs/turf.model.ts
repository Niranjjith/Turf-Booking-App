import { Schema, model } from "mongoose";

const turfSchema = new Schema(
  {
    name: String,
    location: String,
    pricePerHour: Number
  },
  { timestamps: true }
);

export const Turf = model("Turf", turfSchema);
