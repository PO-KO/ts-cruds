// Logger utility and middleware for logging requests and events.
import crypto from "crypto";
import { format } from "date-fns";
import { NextFunction, Request, Response } from "express";
import fs from "fs";
import fsp from "fs/promises";
import path from "path";

// Logs an event message to a log file
export const logEvent = async (message: string, logName: string) => {
  const date = format(new Date(), "yyyy-MM-dd HH:mm:ss");
  const id = crypto.randomUUID();
  const logMessage = `${date}\t\t${id}\t${message}\n`;
  try {
    if (!fs.existsSync(path.join(import.meta.dirname, "..", "logs"))) {
      await fsp.mkdir("logs");
    }
    await fsp.appendFile(
      path.join(import.meta.dirname, "..", "logs", logName),
      logMessage,
    );
  } catch (err) {
    console.log(err);
  }
  console.log(logMessage);
};

// Middleware to log incoming requests
export const logger = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const message = `${req.method}\t${req.get("origin") ?? ""}\t${req.path}`;
  await logEvent(message, "infoLog.txt");
  next();
};
