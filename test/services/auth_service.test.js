import { NotFoundUser } from '@unq-ui/gog-model-js/src/model/Exceptions.js';
import User from '@unq-ui/gog-model-js/src/model/User.js';
import { mock } from 'jest-mock-extended';
import AuthService from '../../src/services/auth_service.js';

describe('AuthService', () => {
  let authService;
  const gogServiceMock = mock();
  const cookieServiceMock = mock();
  const userServiceMock = mock();
  const reqMock = mock();
  const resMock = mock();

  beforeEach(() => {
    // Reset mocks before each test
    // jest.clearAllMocks clears all jest mocks globally (safer)
    jest.clearAllMocks();

    // Some values in the mock objects are not mock functions; only reset those that have mockReset
    const safeReset = (obj) => Object.values(obj).forEach(v => { if (v && typeof v.mockReset === 'function') v.mockReset(); });
    safeReset(gogServiceMock);
    safeReset(cookieServiceMock);
    safeReset(userServiceMock);
    safeReset(reqMock);
    safeReset(resMock);

    authService = new AuthService(gogServiceMock, cookieServiceMock, userServiceMock);
  });

  describe('login', () => {
    it('should login successfully with correct credentials', async () => {
      const credentials = { email: 'test@example.com', password: 'password123' };
      // User constructor (id, email, password, name, image, backgroundImage, games, friends)
      const user = new User('1', credentials.email, credentials.password, 'test user');

      userServiceMock.findUserByEmailAndPassword.mockReturnValue(user);

      const result = await authService.login(credentials, reqMock, resMock);

      expect(result).toBe(user);
      expect(userServiceMock.findUserByEmailAndPassword).toHaveBeenCalledWith(credentials.email, credentials.password);
      expect(cookieServiceMock.createNewToken).toHaveBeenCalledWith(user, reqMock, resMock);
    });

    it('should throw NotFoundUser for invalid credentials', async () => {
      const credentials = { email: 'wrong@example.com', password: 'wrongpassword' };

      userServiceMock.findUserByEmailAndPassword.mockReturnValue(null);

      await expect(authService.login(credentials, reqMock, resMock)).rejects.toThrow(NotFoundUser);
      expect(userServiceMock.findUserByEmailAndPassword).toHaveBeenCalledWith(credentials.email, credentials.password);
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });

    it('should throw a validation error for invalid email', async () => {
      const credentials = { email: 'not-an-email', password: 'password123' };

      await expect(authService.login(credentials, reqMock, resMock)).rejects.toThrow('email must be a valid email');
      expect(userServiceMock.findUserByEmailAndPassword).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });

    it('should throw a validation error for missing password', async () => {
      const credentials = { email: 'test@example.com' };

      await expect(authService.login(credentials, reqMock, resMock)).rejects.toThrow('password is a required field');
      expect(userServiceMock.findUserByEmailAndPassword).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        name: 'new user',
        email: 'newuser@example.com',
        password: 'newpassword123',
        image: 'https://example.com/avatar.png',
        backgroundImage: 'https://example.com/bg.png'
      };
      const newUser = new User('2', userData.email, userData.password, userData.name, userData.image, userData.backgroundImage);

      gogServiceMock.addNewUser.mockReturnValue(newUser);

      const result = await authService.register(userData, reqMock, resMock);

      expect(result).toBe(newUser);
      expect(gogServiceMock.addNewUser).toHaveBeenCalledWith(expect.objectContaining(userData));
      expect(cookieServiceMock.createNewToken).toHaveBeenCalledWith(newUser, reqMock, resMock);
    });

    it('should throw a validation error if required fields are missing', async () => {
      const userData = {
        name: 'new user',
        email: 'newuser@example.com',
        // password is intentionally omitted
      };

      await expect(authService.register(userData, reqMock, resMock)).rejects.toThrow('backgroundImage is a required field');
      expect(gogServiceMock.addNewUser).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });

    it('should throw a validation error for invalid email', async () => {
      const userData = {
        name: 'new user',
        email: 'not-an-email',
        password: 'newpassword123',
        image: 'https://example.com/avatar.png',
        backgroundImage: 'https://example.com/bg.png'
      };

      await expect(authService.register(userData, reqMock, resMock)).rejects.toThrow('email must be a valid email');
      expect(gogServiceMock.addNewUser).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });

    it('should throw a validation error for invalid image URL', async () => {
      const userData = {
        name: 'new user',
        email: 'newuser@example.com',
        password: 'newpassword123',
        image: 'not-a-valid-url',
        backgroundImage: 'https://example.com/bg.png'
      };

      await expect(authService.register(userData, reqMock, resMock)).rejects.toThrow('image must be a valid URL');
      expect(gogServiceMock.addNewUser).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });

    it('should throw a validation error for invalid backgroundImage URL', async () => {
      const userData = {
        name: 'new user',
        email: 'newuser@example.com',
        password: 'newpassword123',
        image: 'https://example.com/avatar.png',
        backgroundImage: 'not-a-valid-url'
      };

      await expect(authService.register(userData, reqMock, resMock)).rejects.toThrow('backgroundImage must be a valid URL');
      expect(gogServiceMock.addNewUser).not.toHaveBeenCalled();
      expect(cookieServiceMock.createNewToken).not.toHaveBeenCalled();
    });
  });

  describe('logout', () => {
    it('should clear the token on logout', async () => {
      await authService.logout(reqMock, resMock);

      expect(cookieServiceMock.clearToken).toHaveBeenCalledWith(reqMock, resMock);
    });
  });
});
