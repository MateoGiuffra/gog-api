import { BadRequestException } from "../errors/exceptions.js";
/**
 * @class TagService
 * @param {initGogSystem} gogService
*/
export default class TagService {
    constructor(gogService) {
        this.gogService = gogService;
    }

    getTags() {
        return this.gogService.tags;
    }

    getGamesByTag(tagId, page) {
        if (page < 0) {
            throw new BadRequestException("The page number must be greater than or equal to 1.")
        }
        return this.gogService.getGamesByTag(tagId, page);
    }

}