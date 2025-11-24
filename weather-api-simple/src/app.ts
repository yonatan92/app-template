import express, { Application, Request, Response } from "express";
import cors from "cors";
import { requestLogger } from "./middleware/requestLogger";
import { routes } from "./routes";

const app: Application = express();

app.use(express.json());
app.use(cors());

// Custom logger middleware
app.use(requestLogger);

// Routes
app.use("/", routes);

export default app;
