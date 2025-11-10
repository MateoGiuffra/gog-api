import { NotFoundUser } from "@unq-ui/gog-model-js/src/model/Exceptions.js";
import { loginBodySchema, registerBodySchema } from "../controllers/validations.js";

export default class AuthService {
    constructor(gogService, cookieService, userService) {
        this.gogService = gogService;
        this.cookieService = cookieService;
        this.userService = userService;
    }

    async login(body, req, res) {
        const { email, password } = await loginBodySchema.validate(body);
        const user = this.userService.findUserByEmailAndPassword(email, password);
        if (!user) throw new NotFoundUser("Invalid credentials");
        this.cookieService.createNewToken(user, req, res);
        return user;
    }

    async register(userData, req, res) {
        const newUser = await registerBodySchema.validate(userData);
        const user = this.gogService.addNewUser(newUser);
        this.cookieService.createNewToken(user, req, res);
        return user;
    }

    async logout(req, res) {
        this.cookieService.clearToken(req, res);
    }

}