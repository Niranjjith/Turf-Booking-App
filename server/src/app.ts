import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorMiddleware } from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.use((_req, res) => {
  res.status(404).json({ message: "Not found" });
});
app.use(errorMiddleware);

export default app;
