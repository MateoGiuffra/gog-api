import { BadRequestException } from "../../errors/exceptions.js";
import UserService from "../../services/user_service.js";
import { toSimpleCart, toSimpleGameWithPrice, toSimpleReviewOfGame, toSimpleUser } from "../dtos.js";
/**
 * @class UserController
 * @param {UserService} userService 
*/
class UserController {
  constructor(userService) {
    this.userService = userService;
  }

  getUserReviews = (req, res) => {
    this.validateId(req);
    const { id } = req.params;
    const userReviews = this.userService.getUserReviews(id);
    const userSimpleReviews = userReviews.map((r) => toSimpleReviewOfGame(r));
    res.status(200).json(userSimpleReviews)
  }

  validateId(req) {
    if (!req.params.id) {
      throw new BadRequestException("The user id must be provided")
    }
  }

  validateUserId(req) {
    if (!req.user.id) {
      throw new BadRequestException("The user id must be provided")
    }
  }

  getCart = (req, res) => {
    this.validateUserId(req);
    const userId = req.user.id;
    const cart = userService.getCart(userId);
    return res.status(200).json(toSimpleCart(cart));
  };

  getUser = (req, res) => {
    const { id } = req.params;
    const user = this.userService.getUser(id);
    return res.status(200).json(toSimpleUser(user));
  };

  getFriends = (req, res) => {
    this.validateId(req);
    const user = this.userService.getUser(id);
    return res.status(200).json(user.friends.map(toSimpleUser));
  };

  addOrRemoveFriend = (req, res) => {
    this.validateId(req);
    this.validateUserId(req);
    const userId = req.user.id;
    const { id } = req.params;
    const user = this.userService.addOrRemoveFriend(userId, id);
    user.games = userWithoutPassword.games.map(toSimpleGameWithPrice);
    return res.status(200).json(user);
  };

  getCurrentUser = (req, res) => {
    const userId = req.user.id;
    const user = this.userService.getUser(userId);
    return res.status(200).json(toSimpleUser(user));
  };
}

export default UserController;