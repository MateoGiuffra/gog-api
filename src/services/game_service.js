import { toSimpleGameWithPrice } from "../controllers/dtos.js";
import { reviewBodySchema } from "../controllers/validations.js";
import { BadRequestException } from "../errors/exceptions.js";

/**
 * @class GameService
 * @param {initGogSystem} gogService
*/
export default class GameService {

  constructor(gogService) {
    this.gogService = gogService;
  }

  async addReview(userId, gameId, reviewData) {
    const validReview = await reviewBodySchema.validate(reviewData);
    const newReview = {
      isRecommended: validReview.isRecommended,
      text: validReview.text,
      gameId: gameId
    };
    return this.gogService.addReview(userId, newReview);
  }

  getAllGames(page, amount) {
    if (page < 0) {
      throw new BadRequestException("The page number must be greater than or equal to 1.")
    }
    const reqPage = this.gogService.getGames(page);
    let gamesList = reqPage.list.map(({ reviews, relatedGames, ...game }) => toSimpleGameWithPrice(game));

    if (amount || amount === 0) {
      gamesList = gamesList.slice(0, amount);
    }
    reqPage.list = gamesList;
    return reqPage;
  }

  getRecommendedGames() {
    return this.gogService.getRecommendedGames();
  };

  removeGameFromCart(userId, gameId) {
    if (!gameId || !userId) {
      throw new BadRequestException("The game id and user id must be provided")
    }
    return this.gogService.removeGameFromCart(userId, gameId);
  }

  addGameToCart(userId, gameId) {
    return this.gogService.addGameToCart(userId, gameId);
  }

  getGameById(gameId) {
    return this.gogService.getGame(gameId);
  }

}