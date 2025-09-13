import { User } from "@prisma/client";

export const userResponse = (user: User) => {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    dateOfBirth: user.dateOfBirth,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
};

export const usersResponse = (users: User[]) => {
  return users.map((user) => userResponse(user));
};

export const deleteUserResponse = (user: User) => {
  return {
    id: user.id,
    username: user.username,
  };
};
