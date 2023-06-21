"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {},
    SUCCESS: {
        PRODUCT_NOT_AVAILBLE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
                "message": "Sorry product is not availble in stock",
                "type": "PRODUCT_NOT_AVAILBLE",
                "data": data
            };
        }
    }
};
//# sourceMappingURL=cartConstants.js.map