// Utility functions for creating and verifying JSON Web Tokens (JWT).
import type { JwtPayload, SignOptions } from "jsonwebtoken";

import { UnauthorizedError } from "#middlewares/errorHandler/errors.js";
import jwt from "jsonwebtoken";

// Creates a JWT with the given payload, type, and expiration
export const createJWT = (
  payload: JwtPayload,
  type: "access" | "refresh",
  exp: SignOptions["expiresIn"],
) => {
  // Select the appropriate secret key based on token type
  const secretKey =
    type === "access"
      ? process.env.ACCESS_SECRET_KEY
      : process.env.REFRESH_SECRET_KEY;

  if (!secretKey) throw new Error("Secret key invalid");

  const token = jwt.sign({ data: payload }, secretKey, {
    expiresIn: exp,
  });

  if (!token) {
    throw Error("JWT signing error");
  }

  return token;
};

// Verifies a JWT and returns the decoded payload
export const verifyJWT = (token: string, type: "access" | "refresh") => {
  try {
    // Select the appropriate secret key based on token type
    const secretKey =
      type === "access"
        ? process.env.ACCESS_SECRET_KEY
        : process.env.REFRESH_SECRET_KEY;

    if (!secretKey) throw new Error("Secret key invalid");

    return jwt.verify(token, secretKey);
  } catch (err) {
    if (
      typeof err === "object" &&
      err !== null &&
      "name" in err &&
      (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError")
    ) {
      throw new UnauthorizedError("Invalid token");
    } else {
      throw err;
    }
  }
};
