class BadRequestException extends Error {
    constructor(message) {
        super(message);
        this.name = "BadRequestException";
    }
}

class NotFound extends Error {
    constructor(message) {
        super(message);
        this.name = "NotFound";
    }
}

class Unathorized extends Error {
    constructor(message) {
        super(message);
        this.name = "Unathorized";
    }
}

class InvalidParams extends BadRequestException {
    constructor(message) {
        super(message);
        this.name = "InvalidParams";
    }
}

export {
    BadRequestException,
    InvalidParams,
    NotFound,
    Unathorized
};
