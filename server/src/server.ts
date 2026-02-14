import app from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { seed } from "./config/seed";

(async () => {
  await connectDB();
  await seed();
  app.listen(env.PORT, () =>
    console.log(`🚀 Server running on port ${env.PORT}`)
  );
})();
