class ApiError extends Error {

    constructor(statusCode, message) {
        super(message);
                this.statusCode = statusCode;
        this.isOperational = true; // Mark this error as operational FLAG
        Error.captureStackTrace(this, this.constructor);
    }

    static badRequest(message = 'Bad Request') {
        return new ApiError(400, message);
    }
    static unauthorized(message = 'Unauthorized') {
        return new ApiError(401, message);
    }
    static forbidden(message = 'Forbidden') {
        return new ApiError(403, message);
    }
    static notFound(message = 'Not Found') {
        return new ApiError(404, message);
    }
    static conflict(message = 'Conflict') {
        return new ApiError(409, message);
    }
}

// throw new ApiError(400, 'This is a custom API error');