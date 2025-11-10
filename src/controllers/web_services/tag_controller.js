import { InvalidParams } from "../../errors/exceptions.js";
import { toSimpleGameWithPrice } from "../dtos.js";
class TagController {
  constructor(tagService) {
    this.tagService = tagService;
  }

  getTags = (_req, res) => {
    const tags = this.tagService.getTags()
    return res.status(200).json(tags);
  };

  getGamesByTag = (req, res) => {
    this.validateParams(req);
    const tagId = req.params.id;
    const page = req.query.page || 1;
    const gamesByTag = this.tagService.getGamesByTag(tagId, page);
    const gamesDTOByTag = gamesByTag.list.map(({ reviews, relatedGames, ...game }) => toSimpleGameWithPrice(game));
    return res.status(200).json(gamesDTOByTag);
  }

  validateParams(req) {
    if (!req.params.id) {
      throw new InvalidParams("The tag id and page must be provided")
    }
  }
}

export default TagController;