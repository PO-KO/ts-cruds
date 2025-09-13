import globalResponse from "#utils/globalResponse.js";
// Controller for user-related endpoints (create, get, delete users).
import { Request, Response } from "express";

import UserService from "./userService.js";
import { CreateUserRequest, UserParamRequest } from "./userTypes.js";

// Handles user requests
class UserController {
  // Injects the UserService dependency
  constructor(private readonly userService: UserService) {}

  // Handles user creation
  createUser = async (req: CreateUserRequest, res: Response) => {
    const user = await this.userService.createUser(req.body);
    return res
      .status(201)
      .json(globalResponse(user, "Create users successfully"));
  };

  // Handles user deletion
  deleteUser = async (req: UserParamRequest, res: Response) => {
    const user = await this.userService.deleteUser(req.params.id);
    return res.json(globalResponse(user, "Deleted successfully"));
  };

  // Handles getting a user by ID
  getUserById = async (req: Request, res: Response) => {
    const user = await this.userService.getUserById(req.params.id);
    return res.json(globalResponse(user, "Get user successfully"));
  };

  // Handles getting all users
  getUsers = async (_req: Request, res: Response) => {
    const users = await this.userService.getUsers();
    return res.json(globalResponse(users, "Getting all users successfully"));
  };
}

export default UserController;
