// Utils
import { InvalidParams } from "../../errors/exceptions.js";
import { toGameDTO, toSimpleCart, toSimpleGame, toSimpleGameWithPrice } from "../dtos.js";

/**
 * @class GameController
 * @param {initGogSystem} gogService
 * @param {TokenService} tokenService - Servicio para manejo de autenticación.
*/

export default class GameController {

  constructor(gameService) {
    this.gameService = gameService;
  }

  addReview = async (req, res) => {
    const userId = req.user.id;
    const { id: gameId } = req.params;
    this.validateParams(req, gameId);
    const game = await this.gameService.addReview(userId, gameId, req.body);
    return res.status(200).json(toSimpleGame(game));
  };

  validateParams(req, gameId) {
    if (!req.user || !req.user.id || !gameId) {
      throw new InvalidParams("The game id and user id must be provided");
    }
  }

  getAllGames = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const amount = parseInt(req.query.amount);
    const reqPage = this.gameService.getAllGames(page, amount);
    return res.status(200).json(reqPage);
  };

  getGameById = (req, res) => {
    const { game_id } = req.params;
    const game = this.gameService.getGameById(game_id);
    return res.status(200).json(toGameDTO(game));
  };

  removeGameFromCart = (req, res) => {
    const userId = req.user.id;
    const { game_id } = req.params;
    const cart = this.gameService.removeGameFromCart(userId, game_id);
    return res.status(200).json(toSimpleCart(cart));
  };

  addGameToCart = (req, res) => {
    const { game_id } = req.params;
    const userId = req.user.id;
    const cart = this.gameService.addGameToCart(userId, game_id);
    return res.status(200).json(toSimpleCart(cart));
  };

  getRecommendedGames = (_req, res) => {
    const games = this.gameService.getRecommendedGames();
    return res.status(200).json(games.map(toSimpleGameWithPrice));
  };

}
