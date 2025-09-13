// Middleware for checking and verifying JWT in the Authorization header.
import userModule from "#components/user/userModule.js";
import { UnauthorizedError } from "#middlewares/errorHandler/errors.js";
import { verifyJWT } from "#utils/jwt.js";
import { User } from "@prisma/client/edge";
import { NextFunction, Request, Response } from "express";

// Extends Express Request to include user property
interface CheckJWTRequest extends Request {
  user: null | User;
}

// Middleware to check JWT and attach user to request
const checkJWT = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = (req as CheckJWTRequest).headers.authorization;

  // Check for Bearer token in Authorization header
  if (!authHeader?.startsWith("Bearer ")) {
    next(new UnauthorizedError("No token provided"));
    return;
  }

  const accessToken = authHeader.split(" ")[1];

  // Verify JWT and find user
  const result = verifyJWT(accessToken, "access") as {
    data: { username: string };
  };

  console.log(result);

  userModule.repo
    .findUserByUsername(result.data.username)
    .then((foundUser) => {
      if (!foundUser) {
        next(new UnauthorizedError("Access token invalid!"));
        return;
      }

      (req as CheckJWTRequest).user = foundUser;
      next();
    })
    .catch((error: unknown) => {
      next(error);
    });
};

export default checkJWT;
