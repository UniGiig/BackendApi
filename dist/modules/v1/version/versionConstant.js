"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config_1 = require("../../../config");
exports.MESSAGES = {
    SUCCESS: {
        REVIEWED: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "The gig has successfully been reviewed.",
            type: "REVIEWED"
        }
    },
    ERROR: {
        REVIEW_EXISTS: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "There is already a review at for the gig you are trying to review.",
            type: "REVIEW_EXISTS"
        }
    }
};
//# sourceMappingURL=versionConstant.js.map