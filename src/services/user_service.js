import { NotFound } from "../errors/exceptions.js";

/**
 * @class UserService
 * @param {initGogSystem} gogService
*/
export default class UserService {
    constructor(gogService) {
        this.gogService = gogService;
    }

    findUserByEmailAndPassword(email, password) {
        return this.gogService.users.find((user) =>
            user.email === email && user.password === password
        );
    }

    getUserReviews(userId) {
        return this.gogService.getUserReviews(userId);
    }

    addNewUser(userData) {
        return this.gogService.register(userData);
    }

    getUser(userId) {
        return this.gogService.getUser(userId);
    }

    getCart(userId) {
        const cart = this.gogService.getCart(userId);
        if (!cart) {
            throw new NotFound("Cart not found");
        }
        return cart;
    }

    addOrRemoveFriend(userId, friendId) {
        const updatedUser = this.gogService.addOrRemoveFriend(userId, friendId);
        const { friends, password, reviews, ...userWithoutPassword } = updatedUser
        return userWithoutPassword;

    }

}