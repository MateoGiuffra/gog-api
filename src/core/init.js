import { initGogSystem } from "@unq-ui/gog-model-js";
import AuthController from "../controllers/web_services/auth_controller.js";
import GameController from "../controllers/web_services/game_controller.js";
import PurchaseController from "../controllers/web_services/purchase_controller.js";
import SearchController from "../controllers/web_services/search_controller.js";
import TagController from "../controllers/web_services/tag_controller.js";
import UserController from "../controllers/web_services/user_controller.js";
import TokenService from "../services/token_service.js";
// services
import AuthService from "../services/auth_service.js";
import GameService from "../services/game_service.js";
import PurchaseService from "../services/purchase_service.js";
import SearchService from "../services/search_service.js";
import TagService from "../services/tag_service.js";
import UserService from "../services/user_service.js";
import CookieService from "../services/cookie_service.js";
export const gogSystem = initGogSystem();

// services
export const tokenService = new TokenService(gogSystem);
const cookieService = new CookieService(tokenService);
const userService = new UserService(gogSystem);
const authService = new AuthService(gogSystem, cookieService, userService);
const purchaseService = new PurchaseService(gogSystem);
const searchService = new SearchService(gogSystem);
const tagService = new TagService(gogSystem);
const gameService = new GameService(gogSystem);


// controllers
export const gameController = new GameController(gameService);
export const userController = new UserController(userService);
export const purchaseController = new PurchaseController(purchaseService);
export const searchController = new SearchController(searchService);
export const tagController = new TagController(tagService);
export const authController = new AuthController(authService);