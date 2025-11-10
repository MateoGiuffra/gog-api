import e from "express";
export const tagsRoutes = (tagsController) => {
  const router = e.Router();

  router.get("/", (req, res) => tagsController.getTags(req, res));
  router.get("/:id", (req, res) => tagsController.getGamesByTag(req, res));

  return router;
};