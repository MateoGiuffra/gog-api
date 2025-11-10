import { BadRequestException } from "../errors/exceptions.js";

export default class SearchService {
    constructor(gogService) {
        this.gogService = gogService;
    }

    search(query, page) {
        if (page < 0 || !query) {
            throw new BadRequestException("Query invalid parameters")
        }
        const { list, amountOfElements, amountOfPages, currentPage } = this.gogService.searchGame(query, page);
        const games = list.map(toSimpleGameWithPrice);
        return { amountOfElements, amountOfPages, currentPage, games };
    }
};
