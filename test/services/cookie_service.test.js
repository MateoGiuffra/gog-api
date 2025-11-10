import { mock } from 'jest-mock-extended';
import CookieService from '../../src/services/cookie_service.js';
import { COOKIE_MAX_AGE, SECURE } from '../../src/core/config.js';

describe('CookieService', () => {
  let cookieService;
  const tokenServiceMock = mock();
  const resMock = mock();

  beforeEach(() => {
    jest.clearAllMocks();
    const safeReset = (obj) => Object.values(obj).forEach(v => { if (v && typeof v.mockReset === 'function') v.mockReset(); });
    safeReset(tokenServiceMock);
    safeReset(resMock);
    cookieService = new CookieService(tokenServiceMock);
  });

  describe('createNewToken', () => {
    it('should create a new token and set it in a cookie', () => {
      const user = { id: '1' };
      const token = 'some-jwt-token';
      tokenServiceMock.generateToken.mockReturnValue(token);

      cookieService.createNewToken(user, {}, resMock);

      expect(tokenServiceMock.generateToken).toHaveBeenCalledWith(user.id);
      expect(resMock.cookie).toHaveBeenCalledWith(
        'token',
        token,
        {
          httpOnly: true,
          secure: SECURE,
          sameSite: 'lax',
          maxAge: COOKIE_MAX_AGE
        }
      );
    });
  });

  describe('clearToken', () => {
    it('should clear the token cookie', () => {
      cookieService.clearToken({}, resMock);

      expect(resMock.clearCookie).toHaveBeenCalledWith('token');
    });
  });
});
