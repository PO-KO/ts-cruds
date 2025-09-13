// Maps authentication data between internal and response formats.
import { User } from "@prisma/client";

import { AuthLoginResponseData, AuthRefreshResponseData } from "./authType.js";

// Maps user and access token to login response data
export const getAuthLoginResponseData = (
  user: User,
  accessToken: string,
): AuthLoginResponseData => {
  return {
    user: {
      id: user.id,
      username: user.username,
    },
    accessToken,
    exp: Number(process.env.ACCESS_TOKEN_EXP),
  };
};

// Maps access token to refresh response data
export const getAuthRefreshResponseData = (
  accessToken: string,
): AuthRefreshResponseData => {
  return {
    accessToken,
    exp: Number(process.env.ACCESS_TOKEN_EXP),
  };
};
