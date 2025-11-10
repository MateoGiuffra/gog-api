import e from "express";
export const searchRoutes = (searchController) => {
  const router = e.Router();

  router.get("/", (req, res) => searchController.search(req, res));

  return router;
};
