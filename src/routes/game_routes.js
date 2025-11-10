import e from "express";
import { accessControl } from "../middlewares/access_control.js";
export const gamesRoutes = (gamesController) => {
  const router = e.Router();
  // public routes
  router.get("/", (req, res) => gamesController.getAllGames(req, res));
  router.get("/recommended", (req, res) => gamesController.getRecommendedGames(req, res));
  router.route("/:game_id")
    .get((req, res) => gamesController.getGameById(req, res));

  // protect subsequent routes in this router
  router.use(accessControl);

  // protected routes
  router.put("/:id/reviews", (req, res) => gamesController.addReview(req, res));
  router.put("/:game_id", (req, res) => gamesController.addGameToCart(req, res));
  router.delete("/:game_id", (req, res) => gamesController.removeGameFromCart(req, res));

  return router;
};
