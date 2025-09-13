// Type definitions for user requests and responses.
import type { ParamsDictionary } from "express-serve-static-core";

import { Request } from "express";

// Data required to create a user
export interface CreateUserData {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "ADMIN" | "USER";
  dateOfBirth: string;
  password: string;
}

// Request type for creating a user
export type CreateUserRequest = Request<
  ParamsDictionary,
  unknown,
  CreateUserData
>;

// Params for user ID
export interface UserParam extends ParamsDictionary {
  id: string;
}

// Request type for user ID param
export type UserParamRequest = Request<UserParam>;

// Data returned for a user
export interface UserResponseData {
  id: string;
  username: string;
}
