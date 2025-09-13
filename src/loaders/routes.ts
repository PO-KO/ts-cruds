// Loads and mounts all application routes (auth, users) into the Express app.
import authModule from "#components/auth/authModule.js";
import userModule from "#components/user/userModule.js";
import { Express } from "express";

// Registers all routes with the Express app
export default (app: Express) => {
  app.use("/auth", authModule.router); // Auth routes
  app.use("/users", userModule.router); // User routes
};
