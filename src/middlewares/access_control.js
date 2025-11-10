import { tokenService } from "../core/init.js";
import { Unathorized } from "../errors/exceptions.js";

export const accessControl = (req, _res, next) => {
    const token = req.cookies && req.cookies.token;
    if (!token) {
        throw new Unathorized("Missing token");
    }

    const user = tokenService.getUserFromToken(token);
    req.user = user;
    next();
};
