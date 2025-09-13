// Centralized error handler middleware for Express app.
import { NextFunction, Request, Response } from "express";

import { logEvent } from "../logger.js";
import { AppError } from "./errors.js";

// Handles all errors thrown in the app
export const errorHandler = async (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  void _next;
  if (err.isOpertaional) {
    const errorMsg = `${err.name}: ${err.message}`;
    await logEvent(errorMsg, "errLog.txt");

    return res
      .status(err.statusCode)
      .json(getResponse(err.message, err.status, false));
  }

  await logEvent(err.name, "errLog.txt");

  res.status(500).json(getResponse("Something went wrong!", err.status));
};

// Helper to format error response
const getResponse = (
  message: string,
  status: "error" | "fail",
  success = false,
) => {
  return {
    message,
    status,
    success,
  };
};
