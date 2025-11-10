import e from "express";
import { accessControl } from "../middlewares/access_control.js";

export const purchaseRoutes = (purchaseController) => {
  const router = e.Router();

  // protect all purchase routes
  router.use(accessControl);

  router.post("/", (req, res) => purchaseController.buyItems(req, res));

  return router;
};
