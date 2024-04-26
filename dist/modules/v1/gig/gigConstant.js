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
        HIRED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "Student successfully hired",
            type: "HIRED"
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
        },
        INVAILID_GIG_ID: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
            message: "Sorry, this gig is already scheduled.",
            type: "INVAILID_GIG_ID"
        },
        GIG_NOT_APPLIED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
            message: "Sorry, The gig is not applied",
            type: "GIG_NOT_APPLIED"
        },
        GIG_ALREADY_SCHEDULED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
            message: "Sorry, The gig is already scheduled",
            type: "GIG_ALREADY_SCHEDULED"
        },
        GIG_ALREADY_CANCELED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
            message: "Sorry, The gig is already cancelled",
            type: "GIG_ALREADY_CANCELED"
        },
        GIG_ALREADY_COMPLETED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
            message: "Sorry, The gig is already completed",
            type: "GIG_ALREADY_COMPLETED"
        },
        INVALID_DATA: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "The data provided is invalid",
            type: "INVALID_DATA"
        }
    }
};
//# sourceMappingURL=gigConstant.js.map