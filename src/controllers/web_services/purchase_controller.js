import { toSimpleUser } from "../dtos.js";

class PurchaseController {

  constructor(purchaseService) {
    this.purchaseService = purchaseService;
  }

  buyItems = async (req, res) => {
    const userId = req.user.id;
    const user_purchase = await this.purchaseService.buyItems(userId, req.body);
    return res.status(200).json(toSimpleUser(user_purchase));
  }

}

export default PurchaseController;
