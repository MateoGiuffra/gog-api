import User from '@unq-ui/gog-model-js/src/model/User.js';
import { mock } from 'jest-mock-extended';
import { NotFound } from '../../src/errors/exceptions.js';
import UserService from '../../src/services/user_service.js';

describe('UserService', () => {
  let userService;
  const gogServiceMock = mock();

  beforeEach(() => {
    jest.clearAllMocks();
    const safeReset = (obj) => Object.values(obj).forEach(v => { if (v && typeof v.mockReset === 'function') v.mockReset(); });
    safeReset(gogServiceMock);
    userService = new UserService(gogServiceMock);
  });

  describe('findUserByEmailAndPassword', () => {
    it('should return a user for correct credentials', () => {
      const email = 'test@example.com';
      const password = 'password123';
      const user = new User('1', email, password, 'test user');
      gogServiceMock.users = [user];

      const result = userService.findUserByEmailAndPassword(email, password);

      expect(result).toBe(user);
    });

    it('should return undefined for incorrect credentials', () => {
      const email = 'wrong@example.com';
      const password = 'wrongpassword';
      gogServiceMock.users = [];

      const result = userService.findUserByEmailAndPassword(email, password);

      expect(result).toBeUndefined();
    });
  });

  describe('getUserReviews', () => {
    it('should return user reviews', () => {
      const userId = '1';
      const reviews = [{ id: 'r1', text: 'Great game!' }];
      gogServiceMock.getUserReviews.mockReturnValue(reviews);

      const result = userService.getUserReviews(userId);

      expect(result).toBe(reviews);
      expect(gogServiceMock.getUserReviews).toHaveBeenCalledWith(userId);
    });
  });

  describe('addNewUser', () => {
    it('should add a new user', () => {
      const userData = { name: 'new user', email: 'new@example.com', password: 'password' };
      const newUser = new User('2', userData.email, userData.password, userData.name);
      gogServiceMock.register.mockReturnValue(newUser);

      const result = userService.addNewUser(userData);

      expect(result).toBe(newUser);
      expect(gogServiceMock.register).toHaveBeenCalledWith(userData);
    });
  });

  describe('getUser', () => {
    it('should return a user by id', () => {
      const userId = '1';
      const user = new User(userId, 'test@example.com', 'password', 'test user');
      gogServiceMock.getUser.mockReturnValue(user);

      const result = userService.getUser(userId);

      expect(result).toBe(user);
      expect(gogServiceMock.getUser).toHaveBeenCalledWith(userId);
    });
  });

  describe('getCart', () => {
    it('should return the user cart', () => {
      const userId = '1';
      const cart = { items: [{ id: 'g1', name: 'Game 1' }] };
      gogServiceMock.getCart.mockReturnValue(cart);

      const result = userService.getCart(userId);

      expect(result).toBe(cart);
      expect(gogServiceMock.getCart).toHaveBeenCalledWith(userId);
    });

    it('should throw NotFound if cart is not found', () => {
      const userId = '1';
      gogServiceMock.getCart.mockReturnValue(null);

      expect(() => userService.getCart(userId)).toThrow(NotFound);
      expect(() => userService.getCart(userId)).toThrow('Cart not found');
      expect(gogServiceMock.getCart).toHaveBeenCalledWith(userId);
    });
  });

  describe('addOrRemoveFriend', () => {
    it('should add or remove a friend and return user without sensitive data', () => {
      const userId = '1';
      const friendId = '2';
      const updatedUser = new User(userId, 'test@example.com', 'password', 'test user');
      updatedUser.friends = ['friend1'];
      updatedUser.reviews = ['review1'];

      gogServiceMock.addOrRemoveFriend.mockReturnValue(updatedUser);

      const result = userService.addOrRemoveFriend(userId, friendId);

      expect(gogServiceMock.addOrRemoveFriend).toHaveBeenCalledWith(userId, friendId);
      expect(result).not.toHaveProperty('password');
      expect(result).not.toHaveProperty('friends');
      expect(result).not.toHaveProperty('reviews');
      console.log("result: ", result)
      expect(result).toEqual({
        id: userId,
        email: 'test@example.com',
        name: 'test user',
        image: undefined,
        backgroundImage: undefined,
        games: [],
      });
    });
  });
});
