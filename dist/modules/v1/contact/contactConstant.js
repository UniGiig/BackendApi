"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config_1 = require("../../../config");
exports.MESSAGES = {
    SUCCESS: {},
    ERROR: {
        INVALID_DATA: {
            statusCode: config_1.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "The data provided is invalid",
            type: "INVALID_DATA"
        }
    }
};
//# sourceMappingURL=contactConstant.js.map