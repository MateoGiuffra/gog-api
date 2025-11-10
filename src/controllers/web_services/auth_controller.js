import { toAuthUser, toSimpleUser } from "../dtos.js";

export default class AuthController {
    constructor(authService, userService) {
        this.authService = authService;
        this.userService = userService;
    }

    login = async (req, res) => {
        const user = await this.authService.login(req.body, req, res);
        return res.status(200).json(toAuthUser(user));
    };

    register = async (req, res) => {
        const user = await this.authService.register(req.body, req, res);
        return res.status(201).json(toAuthUser(user));
    };

    logout = (req, res) => {
        this.authService.logout(req, res);
        return res.sendStatus(200);
    };

    getCurrentUser = (req, res) => {
        const userId = req.user.id;
        const user = this.userService.getUser(userId);
        return res.status(200).json(toSimpleUser(user));
    };


}