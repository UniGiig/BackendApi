"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        DUPLICATE_KEY_ERROR_CODE: 11000,
        PRODUCT_TYPE_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Product type with this name and type already exists.",
            "type": "PRODUCT_TYPE_ALREADY_EXIST"
        },
    },
    SUCCESS: {
        PRODUCT_TYPE_ADDED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Product Type added successfully.",
                "type": "PRODUCT_ADD",
                "data": data
            };
        },
        PRODUCT_TYPE_UPDATED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Product Type updated successfully.",
                "type": "PRODUCT_UPDATED",
                "data": data
            };
        },
        RESPONSE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Response successfully.",
                "type": "RESPONSE",
                "data": data
            };
        }
    }
};
//# sourceMappingURL=productTypeConstant.js.map