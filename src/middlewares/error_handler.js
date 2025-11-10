import {
    CartException,
    NotFoundDeveloper,
    NotFoundGame,
    NotFoundTag,
    NotFoundUser,
    PageException,
    PurchaseException,
    ReviewException,
    UserException,
} from "@unq-ui/gog-model-js/src/model/Exceptions.js";
import { ValidationError } from "yup";
import {
    BadRequestException,
    Unathorized
} from "../errors/exceptions.js";


export function globalErrorHandler(error, _req, res, _next) {
    console.error(error.name);

    let status = 500
    let message = error.message;

    if (error instanceof NotFoundUser || error instanceof NotFoundGame || error instanceof NotFoundTag || error instanceof NotFoundDeveloper) {
        status = 404
    }
    else if (error instanceof BadRequestException || error instanceof ValidationError || error instanceof UserException || error instanceof PurchaseException || error instanceof ReviewException || error instanceof PageException || error instanceof CartException) {
        status = 400
    }
    else if (error.name === "JsonWebTokenError" || error.message === "invalid signature" || error instanceof Unathorized) {
        status = 401
        message = "Unathorized. Invalid credentials.";
    } else {
        console.error(error.stack);
    }

    return res.status(status).json({ error: message });
}