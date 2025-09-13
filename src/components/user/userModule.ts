// Sets up and exports the user module (repository, service, controller, router).
import UserController from "./userController.js";
import UserRepository from "./userRepository.js";
import UserRouter from "./userRouter.js";
import UserService from "./userService.js";

// Instantiate the user repository
const userRepo = new UserRepository();
// Instantiate the user service with the repository
const userService = new UserService(userRepo);
// Instantiate the user controller with the service
const userController = new UserController(userService);
// Instantiate the user router with the controller
const userRouter = new UserRouter(userController);

// Export the module's components
export default {
  repo: userRepo,
  service: userService,
  controller: userController,
  router: userRouter.getRouter(),
};
