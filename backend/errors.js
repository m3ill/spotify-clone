class AppError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

class NotFoundError extends AppError {
    constructor(message) {
        super(message, 404);
        this.name = "NotFoundError";

    }
}

class ConflictError extends AppError {
    constructor(message) {
        super(message, 409);
        this.name = "ConflictError";
    }
}

class BadRequestError extends AppError {
    constructor(message) {
        super(message, 400);
        this.name = "BadRequestError";
    }
}

class UnauthorizedError extends AppError {
    constructor(message) {
        super(message, 401);
        this.name = "UnauthorizedError";
    }
}


module.exports = {
    NotFoundError: NotFoundError,
    ConflictError: ConflictError,
    BadRequestError: BadRequestError,
    UnauthorizedError: UnauthorizedError,
    AppError: AppError
};