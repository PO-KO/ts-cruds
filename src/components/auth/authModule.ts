// Sets up and exports the authentication module (service, controller, router).
import userModule from "../user/userModule.js";
import AuthController from "./authController.js";
import AuthRouter from "./authRouter.js";
import AuthService from "./authService.js";

// Instantiate the authentication service with the user repository
const authService = new AuthService(userModule.repo);
// Instantiate the authentication controller with the service
const authController = new AuthController(authService);
// Instantiate the authentication router with the controller
const authRouter = new AuthRouter(authController);

// Export the module's components
export default {
  service: authService,
  controller: authController,
  router: authRouter.getRouter(),
};
