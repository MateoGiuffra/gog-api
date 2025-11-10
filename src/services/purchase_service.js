import { DraftPurchase } from "@unq-ui/gog-model-js/src/model/Drafts.js";
import { purchaseBodySchema } from "../controllers/validations.js";
/**
 * @class PurchaseService
 * @param {initGogSystem} gogService
*/
export default class PurchaseService {
    constructor(gogService) {
        this.gogService = gogService;
    }

    async buyItems(userId, body) {
        const { cardName, cardNumber, cardExpiration, cardCvv } = await purchaseBodySchema.validate(body);
        const purchase = new DraftPurchase(cardNumber, cardName, cardExpiration, cardCvv);
        return this.gogService.purchase(userId, purchase);
    };
}