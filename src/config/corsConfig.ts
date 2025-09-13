import { CorsOptions } from "cors";

import { AppError } from "../middlewares/errorHandler/errors.js";

// CORS configuration for the Express app.
const whiteList = ["http://localhost:5000"];
const corsOptions: CorsOptions = {
  // Checks if the request origin is allowed
  origin: (
    origin: string | undefined,
    callbak: (err: AppError | null, allow: boolean) => void,
  ) => {
    if (!origin || whiteList.includes(origin)) {
      callbak(null, true);
    } else {
      callbak(new AppError("Not allowed by CORS", 403), false);
    }
  },

  optionsSuccessStatus: 200, // For legacy browser support
};

export default corsOptions;
