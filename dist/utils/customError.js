"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CustomError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.status = statusCode;
        this.message = message;
    }
}
exports.default = CustomError;
//# sourceMappingURL=customError.js.map