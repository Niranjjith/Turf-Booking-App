import { Turf } from "./turf.model";

export const getAllTurfs = async () => {
  return Turf.find().lean();
};

export const getNearbyTurfs = async (lat: number, lng: number) => {
  return Turf.find({
    geo: {
      $near: {
        $geometry: {
          type: "Point",
          coordinates: [lng, lat]
        },
        $maxDistance: 5000 // 5 km
      }
    }
  });
};
