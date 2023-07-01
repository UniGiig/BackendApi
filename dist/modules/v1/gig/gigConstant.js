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
        }
    },
    ERROR: {
        AUTH: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Invalid account",
            type: "AUTHENTICATION"
        }
    }
};
//# sourceMappingURL=gigConstant.js.map