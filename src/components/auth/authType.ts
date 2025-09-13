// Type definitions for authentication requests and responses.
import { UserResponseData } from "#components/user/userTypes.js";
import { Request } from "express";

// Request type for login endpoint
export type AuthLoginRequest = Request<unknown, unknown, AuthLoginRequestData>;

// Data required for login
export interface AuthLoginRequestData {
  username: string;
  password: string;
}

// Response data for login
export interface AuthLoginResponseData {
  user: UserResponseData;
  accessToken: string;
  exp: number | string;
}

// Response data for refresh
export interface AuthRefreshResponseData {
  accessToken: string;
  exp: number | string;
}

// JWT payload for tokens
export interface TokenPayloadData {
  username: string;
}
