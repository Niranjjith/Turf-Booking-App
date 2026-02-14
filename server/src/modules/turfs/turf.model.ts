import { Schema, model } from "mongoose";

const turfSchema = new Schema(
  {
    name: String,
    location: String,
    pricePerHour: Number,
    geo: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true
      }
    }
  },
  { timestamps: true }
);

turfSchema.index({ geo: "2dsphere" });

export const Turf = model("Turf", turfSchema);
