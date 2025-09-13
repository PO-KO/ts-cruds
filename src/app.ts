import corsOptions from "#config/corsConfig.js";
import loadRoutes from "#loaders/routes.js";
// import { errorHandler } from "#middlewares/errorHandler/index.js";
import { logger } from "#middlewares/logger.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";

const app = express();
app.use(cors(corsOptions));
app.use(logger);
app.use(express.json());
app.use(cookieParser());

loadRoutes(app);

// app.use(errorHandler);

export default app;
