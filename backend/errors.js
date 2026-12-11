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


module.exports = {
    NotFoundError: NotFoundError,
    ConflictError: ConflictError,
    AppError: AppError
};