import bcrypt from "bcryptjs";
import { User } from "../modules/users/user.model";
import { Turf } from "../modules/turfs/turf.model";

export const seed = async () => {
  const adminExists = await User.findOne({ email: "admin@gmail.com" });
  if (!adminExists) {
    const hash = await bcrypt.hash("123456", 10);
    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      password: hash,
    });
    console.log("✅ Admin user created (admin@gmail.com / 123456)");
  }

  const nilgiriExists = await Turf.findOne({ name: /nilgiri/i });
  if (!nilgiriExists) {
    await Turf.create({
      name: "Nilgiri College Turf",
      location: "Nilgiri College, The Nilgiris",
      pricePerHour: 500,
      geo: {
        type: "Point",
        coordinates: [76.6959, 11.4086],
      },
    });
    console.log("✅ Nilgiri College Turf added");
  }
};
