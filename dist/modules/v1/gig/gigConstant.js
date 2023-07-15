"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config_1 = require("../../../config");
exports.MESSAGES = {
    SUCCESS: {
        POST_GIG: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.CREATED,
            message: "Gig successfully posted",
            type: "POST_GIG"
        },
        STUDENT_APPLIED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "User successfully applied",
            type: "STUDENT_APPLIED"
        }
    },
    ERROR: {
        AUTH: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Invalid account",
            type: "AUTHENTICATION"
        },
        STUDENT_ALREADY_APPLIED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "User has already applied",
            type: "STUDENT_ALREADY_APPLIED"
        }
    }
};
//# sourceMappingURL=gigConstant.js.map