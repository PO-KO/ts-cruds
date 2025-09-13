// Repository for user data access (database queries for users).
import prisma from "#config/prismaClient.js";

import { CreateUserData } from "./userTypes.js";

// Handles user data access
class UserRepository {
  // Finds all users
  findUsers = async () => {
    const users = await prisma.user.findMany();
    return users;
  };

  // Finds a user by ID
  findUserById = async (id: string) => {
    const user = await prisma.user.findUnique({
      where: {
        id: id,
      },
    });
    return user;
  };

  // Finds a user by username
  findUserByUsername = async (username: string) => {
    const user = await prisma.user.findUnique({
      where: {
        username,
      },
    });
    return user;
  };

  // Finds a user by email
  findUserByEmail = async (email: string, withToken = false) => {
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        tokens: withToken,
      },
    });
    return user;
  };

  // Creates a new user
  createUser = async (newUser: CreateUserData, token: string) => {
    const user = await prisma.user.create({
      data: {
        ...newUser,
        tokens: {
          create: [{ token }],
        },
      },
      include: {
        tokens: true, // Include all posts in the returned object
      },
    });

    return user;
  };

  // Deletes a user by ID
  deleteUser = async (id: string) => {
    const user = await prisma.user.delete({
      where: {
        id,
      },
    });

    return user;
  };

  setUserVerified = async (id: string) => {
    return await prisma.user.update({
      where: {
        id,
      },
      data: {
        isVerified: true,
      },
    });
  };
}

export default UserRepository;
