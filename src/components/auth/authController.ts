import globalResponse from "#utils/globalResponse.js";
// Controller for authentication-related endpoints (login, refresh).
import { Request, Response } from "express";

import AuthService from "./authService.js";
import { AuthLoginRequest } from "./authType.js";

// Handles authentication requests
class AuthController {
  // Injects the AuthService dependency
  constructor(private readonly authService: AuthService) {}

  // Handles user login requests
  loginUser = async (req: AuthLoginRequest, res: Response) => {
    const [data, refreshToken] = await this.authService.login(req.body);

    // Set the refresh token as an HTTP-only cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: Number(process.env.REFRESH_TOKEN_EXP) * 1000,
    });

    return res.json(globalResponse(data, "Login successfully"));
  };

  // Handles refresh token requests
  refreshUser = async (req: Request, res: Response) => {
    const { refreshToken } = req.cookies as { refreshToken: string };
    const data = await this.authService.refresh(refreshToken);

    return res.json(globalResponse(data, "Refreshed successfully"));
  };

  logoutUser = (_req: Request, res: Response) => {
    res.clearCookie("refresgToken", {
      httpOnly: true,
    });

    res.json(globalResponse(null, "Logged out succusfully"));
  };

  verifyUser = async (req: Request, res: Response) => {
    const { email, token } = req.body as { email: string; token: string };

    const { message } = await this.authService.verify(email, token);

    res.json(globalResponse(null, message));
  };
}

export default AuthController;
