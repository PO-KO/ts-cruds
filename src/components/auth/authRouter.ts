// Defines authentication routes (login, refresh) and returns the router.
import checkJWT from "#middlewares/checkJWT.js";
import express from "express";

import AuthController from "./authController.js";

// Router for authentication endpoints
class AuthRouter {
  constructor(private readonly authController: AuthController) {}

  // Returns the configured router
  getRouter = () => {
    const router = express.Router();
    router.post("/login", this.authController.loginUser); // Login route
    router.get("/refresh", this.authController.refreshUser); // Refresh token route
    router.use(checkJWT);
    router.post("/logout", this.authController.logoutUser); // Logout route
    return router;
  };
}

export default AuthRouter;
