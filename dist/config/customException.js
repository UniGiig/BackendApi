"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Exception = exports.CustomException = void 0;
const message_constant_1 = require("./message.constant");
const Boom = require("boom");
class CustomException {
    constructor() { }
    tokenGenerateException(error) {
        return new Exception(message_constant_1.MESSAGES.ERROR.TOKEN_GENERATE_ERROR(error));
    }
    invalidTokenException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.INVALID_TOKEN);
    }
    unauthorizedAccessException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
    }
    accessDeniedException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.ACCESS_DENIED);
    }
    userNotFoundException() {
        console.log("Debubgging::");
        return new Exception(message_constant_1.MESSAGES.ERROR.USER_NOT_FOUND);
    }
    blockedException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.BLOCKED);
    }
    deletedException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.DELETED);
    }
    sessionExpiredException() {
        return new Exception(message_constant_1.MESSAGES.ERROR.SESSION_EXPIRED);
    }
}
exports.CustomException = CustomException;
class Exception {
    constructor(error) {
        let self = {};
        let err = new Error();
        let errorToSend = Boom.boomify(err, { statusCode: error.statusCode });
        errorToSend.statusCode = error.statusCode;
        errorToSend.output.statusCode = error.statusCode;
        errorToSend.output.payload = Object.assign({}, error);
        self = errorToSend;
        return self;
    }
}
exports.Exception = Exception;
//# sourceMappingURL=customException.js.map