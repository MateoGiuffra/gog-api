import { COOKIE_MAX_AGE, SECURE } from "../core/config.js";


export default class CookieService {
    constructor(tokenService) {
        this.tokenService = tokenService;
        this.tokenName = 'token';
    }

    createNewToken(user, req, res) {
        const token = this.tokenService.generateToken(user.id);
        const cookieOptions = {
            httpOnly: true,
            secure: SECURE,
            sameSite: 'lax',
            maxAge: COOKIE_MAX_AGE
        };
        res.cookie(this.tokenName, token, cookieOptions);
    }

    clearToken(req, res) {
        res.clearCookie(this.tokenName);
    }


}