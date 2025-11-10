import { mock } from 'jest-mock-extended';
import GameService from '../../src/services/game_service.js';
import { BadRequestException } from '../../src/errors/exceptions.js';
import { toSimpleGameWithPrice } from '../../src/controllers/dtos.js';

jest.mock('../../src/controllers/dtos.js', () => ({
  toSimpleGameWithPrice: jest.fn((game) => ({ ...game, price: 10 })),
}));

describe('GameService', () => {
  let gameService;
  const gogServiceMock = mock();

  beforeEach(() => {
    jest.clearAllMocks();
    const safeReset = (obj) => Object.values(obj).forEach(v => { if (v && typeof v.mockReset === 'function') v.mockReset(); });
    safeReset(gogServiceMock);
    gameService = new GameService(gogServiceMock);
  });

  describe('addReview', () => {
    it('should add a review successfully', async () => {
      const userId = '1';
      const gameId = 'g1';
      const reviewData = { isRecommended: true, text: 'Great game!' };
      const newReview = { gameId, ...reviewData };

      gogServiceMock.addReview.mockReturnValue(newReview);

      const result = await gameService.addReview(userId, gameId, reviewData);

      expect(result).toEqual(newReview);
      expect(gogServiceMock.addReview).toHaveBeenCalledWith(userId, newReview);
    });

    it('should throw a validation error for invalid review data', async () => {
      const userId = '1';
      const gameId = 'g1';
      const reviewData = { isRecommended: 'yes', text: '' }; // isRecommended should be boolean, text should not be empty

      await expect(gameService.addReview(userId, gameId, reviewData)).rejects.toThrow('isRecommended must be a `boolean` type, but the final value was: `"yes"`.');
      expect(gogServiceMock.addReview).not.toHaveBeenCalled();
    });
  });

  describe('getAllGames', () => {
    it('should return all games with simplified price', () => {
      const page = 1;
      const games = { list: [{ id: 'g1', name: 'Game 1' }, { id: 'g2', name: 'Game 2' }], total: 2 };
      gogServiceMock.getGames.mockReturnValue(games);

      const result = gameService.getAllGames(page);

      expect(gogServiceMock.getGames).toHaveBeenCalledWith(page);
      expect(toSimpleGameWithPrice).toHaveBeenCalledTimes(2);
      expect(result.list.length).toBe(2);
      expect(result.total).toBe(2);
    });

    it('should slice the games list by the given amount', () => {
      const page = 1;
      const amount = 1;
      const games = { list: [{ id: 'g1', name: 'Game 1' }, { id: 'g2', name: 'Game 2' }], total: 2 };
      gogServiceMock.getGames.mockReturnValue(games);

      const result = gameService.getAllGames(page, amount);

      expect(result.list.length).toBe(amount);
    });

    it('should throw BadRequestException for negative page number', () => {
      const page = -1;

      expect(() => gameService.getAllGames(page)).toThrow(BadRequestException);
      expect(() => gameService.getAllGames(page)).toThrow('The page number must be greater than or equal to 1.');
    });
  });

  describe('getRecommendedGames', () => {
    it('should return recommended games', () => {
      const recommendedGames = [{ id: 'g3', name: 'Recommended Game' }];
      gogServiceMock.getRecommendedGames.mockReturnValue(recommendedGames);

      const result = gameService.getRecommendedGames();

      expect(result).toBe(recommendedGames);
      expect(gogServiceMock.getRecommendedGames).toHaveBeenCalled();
    });
  });

  describe('removeGameFromCart', () => {
    it('should remove a game from the cart', () => {
      const userId = '1';
      const gameId = 'g1';
      const updatedCart = { items: [] };
      gogServiceMock.removeGameFromCart.mockReturnValue(updatedCart);

      const result = gameService.removeGameFromCart(userId, gameId);

      expect(result).toBe(updatedCart);
      expect(gogServiceMock.removeGameFromCart).toHaveBeenCalledWith(userId, gameId);
    });

    it('should throw BadRequestException if userId or gameId is missing', () => {
      expect(() => gameService.removeGameFromCart(null, 'g1')).toThrow(BadRequestException);
      expect(() => gameService.removeGameFromCart('1', null)).toThrow(BadRequestException);
      expect(() => gameService.removeGameFromCart(null, 'g1')).toThrow('The game id and user id must be provided');
    });
  });

  describe('addGameToCart', () => {
    it('should add a game to the cart', () => {
      const userId = '1';
      const gameId = 'g1';
      const updatedCart = { items: [{ id: 'g1', name: 'Game 1' }] };
      gogServiceMock.addGameToCart.mockReturnValue(updatedCart);

      const result = gameService.addGameToCart(userId, gameId);

      expect(result).toBe(updatedCart);
      expect(gogServiceMock.addGameToCart).toHaveBeenCalledWith(userId, gameId);
    });
  });

  describe('getGameById', () => {
    it('should return a game by id', () => {
      const gameId = 'g1';
      const game = { id: gameId, name: 'Game 1' };
      gogServiceMock.getGame.mockReturnValue(game);

      const result = gameService.getGameById(gameId);

      expect(result).toBe(game);
      expect(gogServiceMock.getGame).toHaveBeenCalledWith(gameId);
    });
  });
});
