import express from "express";
import { accessControl } from "../middlewares/access_control.js";

export const userRoutes = (userController) => {
  const router = express.Router();

  // protect all user routes
  router.use(accessControl);

  router.get("/current", (req, res) => userController.getCurrentUser(req, res));
  router.get("/current/cart", (req, res) => userController.getCart(req, res));
  router.get("/:id", (req, res) => userController.getUser(req, res));
  router.get("/:id/reviews", (req, res) => userController.getUserReviews(req, res));
  router.route("/:id/friends")
    .get((req, res) => userController.getFriends(req, res))
    .put((req, res) => userController.addOrRemoveFriend(req, res));

  return router;
};
