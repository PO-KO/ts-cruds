// Service for handling user business logic (create, get, delete users).
import {
  ConflictError,
  EntityNotFoundError,
} from "#middlewares/errorHandler/errors.js";
import sendEmail from "#utils/emailSender.js";
import generateToken from "#utils/generateToken.js";
import bcrypt from "bcrypt";

import {
  deleteUserResponse,
  userResponse,
  usersResponse,
} from "./userMapper.js";
import UserRepository from "./userRepository.js";
import { CreateUserData } from "./userTypes.js";

// Handles user business logic
class UserService {
  // Injects the user repository dependency
  constructor(private readonly userRepo: UserRepository) {
    this.userRepo = userRepo;
  }

  // Gets all users
  getUsers = async () => {
    const users = await this.userRepo.findUsers();

    if (users.length === 0) throw new EntityNotFoundError("Users not found");

    return usersResponse(users);
  };

  // Gets a user by ID
  getUserById = async (id: string) => {
    const user = await this.userRepo.findUserById(id);

    if (!user) throw new EntityNotFoundError("User not found");

    return userResponse(user);
  };

  // Creates a new user, checks for duplicate username, hashes password
  createUser = async (newUser: CreateUserData) => {
    let foundUser = await this.userRepo.findUserByUsername(newUser.username);

    if (foundUser) throw new ConflictError("Username is already taken.");

    foundUser = await this.userRepo.findUserByEmail(newUser.email);

    if (foundUser) throw new ConflictError("Email is already taken.");

    const hashedPassword = await bcrypt.hash(newUser.password, 10);
    newUser.password = hashedPassword;
    newUser.dateOfBirth = new Date(newUser.dateOfBirth).toISOString();

    const generatedToken = generateToken(6);

    const user = await this.userRepo.createUser(newUser, generatedToken);
    await sendEmail(newUser.email, "Confirm your sign up", generatedToken);
    return userResponse(user);
  };

  // Deletes a user by ID
  deleteUser = async (id: string) => {
    const foundUser = await this.userRepo.findUserById(id);

    if (!foundUser) throw new EntityNotFoundError("This user does not exist.");

    return deleteUserResponse(await this.userRepo.deleteUser(id));
  };
}

export default UserService;
