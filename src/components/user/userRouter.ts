// Defines user-related routes (create, get, delete users) and returns the router.
import checkJWT from "#middlewares/checkJWT.js";
import express from "express";

import UserController from "./userController.js";

// Router for user endpoints
class UserRouter {
  constructor(private readonly userController: UserController) {}

  // Returns the configured router
  getRouter = () => {
    const router = express.Router();
    router.post("/create", this.userController.createUser); // Create user route
    router.use(checkJWT); // Protects all routes below with JWT authentication
    router.get("/", this.userController.getUsers); // Get all users
    router.get("/:id", this.userController.getUserById); // Get user by ID
    router.delete("/:id", this.userController.deleteUser); // Delete user by ID
    return router;
  };
}

export default UserRouter;
