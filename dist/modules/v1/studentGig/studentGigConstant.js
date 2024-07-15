"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config_1 = require("../../../config");
exports.MESSAGES = {
    SUCCESS: {
        STUDENT_APPLIED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "User successfully applied",
            type: "STUDENT_APPLIED"
        }
    },
    ERROR: {
        STUDENT_ALREADY_INTERESTED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "You have already showed interest in this Gig. Please apply or chat with Gig owner if you have any questions.",
            type: "STUDENT_ALREADY_SHOWED_INTEREST"
        },
        STUDENT_ALREADY_APPLIED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "You have already applied for this Gig. Please chat with Gig owner if you have any questions.",
            type: "STUDENT_ALREADY_APPLIED"
        },
        NO_SUCH_ITEM_EXISTS: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.NO_CONTENT,
            message: "No such item exists",
            type: "NO_SUCH_ITEM_EXISTS"
        },
        GIG_IS_NOT_EXIST: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.NO_CONTENT,
            message: "Sorry, No such gig exists",
            type: "GIG_IS_NOT_EXIST"
        },
        STUDENT_DID_NOT_APPLY_OR_SHOW_INTEREST: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.NO_CONTENT,
            message: "Student did not apply or show interest",
            type: "STUDENT_DID_NOT_APPLY_OR_SHOW_INTEREST"
        }
    }
};
//# sourceMappingURL=studentGigConstant.js.map