"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config/constant");
exports.MESSAGES = {
    ERROR: {},
    SUCCESS: {
        RESPONSE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Resonse get successfully.",
                "type": "RESPONSE",
                "data": data
            };
        }
    }
};
//# sourceMappingURL=gigReviewConstant.js.map