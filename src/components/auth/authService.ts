// Service for handling authentication logic (login, refresh tokens, JWT creation/verification).
import UserRepository from "#components/user/userRepository.js";
import {
  EntityNotFoundError,
  UnauthorizedError,
} from "#middlewares/errorHandler/errors.js";
import { createJWT, verifyJWT } from "#utils/jwt.js";
import { Token } from "@prisma/client";
import bcrypt from "bcrypt";
import { JwtPayload } from "jsonwebtoken";

import {
  getAuthLoginResponseData,
  getAuthRefreshResponseData,
} from "./authMapper.js";
import { AuthLoginRequestData, TokenPayloadData } from "./authType.js";

// AuthService encapsulates authentication logic
class AuthService {
  // Injects the user repository dependency
  constructor(private readonly userRepo: UserRepository) {}

  // Handles user login: verifies credentials, issues tokens
  login = async ({ username, password }: AuthLoginRequestData) => {
    const foundUser = await this.userRepo.findUserByUsername(username);

    if (!foundUser)
      throw new UnauthorizedError("Username or password are incorrect.");

    if (!foundUser.isVerified) throw new UnauthorizedError("Unverified user.");

    const isMatch = await bcrypt.compare(password, foundUser.password);

    if (!isMatch)
      throw new UnauthorizedError("Username or password are incorrect.");

    // jwt creation
    const accessToken = createJWT(
      { username },
      "access",
      Number(process.env.ACCESS_TOKEN_EXP),
    );
    const refreshToken = createJWT(
      { username },
      "refresh",
      Number(process.env.REFRESH_TOKEN_EXP),
    );

    return [getAuthLoginResponseData(foundUser, accessToken), refreshToken];
  };

  // Handles refresh token: verifies token, issues new access token
  refresh = async (refreshToken: string) => {
    const { data } = verifyJWT(refreshToken, "refresh") as JwtPayload;

    if (!data || typeof data === "string" || !("username" in data))
      throw new UnauthorizedError("Invalid refresh token");

    const { username } = data as TokenPayloadData;
    const foundUser = await this.userRepo.findUserByUsername(username);

    if (!foundUser) throw new UnauthorizedError("Invalid refresh token");

    const accessToken = createJWT(
      { username },
      "access",
      Number(process.env.ACCESS_TOKEN_EXP),
    );

    return getAuthRefreshResponseData(accessToken);
  };

  verify = async (email: string, token: string) => {
    const user = await this.userRepo.findUserByEmail(email, true);

    if (!user) throw new EntityNotFoundError("User does not exist");

    const tk = user.tokens.find((tk: Token) => tk.token === token);

    if (!tk) throw new EntityNotFoundError("Incorrect token");

    const updatedUser = await this.userRepo.setUserVerified(user.id);

    return { message: `User ${updatedUser.username} is verified` };
  };
}

export default AuthService;
