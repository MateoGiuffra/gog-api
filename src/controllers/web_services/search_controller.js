import { InvalidParams } from "../../errors/exceptions.js";

class SearchController {

  constructor(searchService) {
    this.searchService = searchService;
  }

  search = (req, res) => {
    validate_params(req);
    const { query } = req.query;
    const { page } = req.query || 1;
    const response = searchService.search(query, page);
    res.status(200).json(response);
  };

  validate_params = (req) => {
    if (!req.params.query || !req.params.page) {
      throw new InvalidParams("Query or Page params must be provided")
    }
  }

}

export default SearchController;
