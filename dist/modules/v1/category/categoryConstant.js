"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        DUPLICATE_KEY_ERROR_CODE: 11000,
        CATEGORY_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Category with this name already exists.",
            "type": "CATEGORY_ALREADY_EXIST"
        },
    },
    SUCCESS: {
        CATEGORY_ADDED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Category added successfully.",
                "type": "CATEGORY_ADDED",
                "data": data
            };
        },
        CATEGORY_UPDATED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Category updated successfully.",
                "type": "CATEGORY_UPDATED",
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
//# sourceMappingURL=categoryConstant.js.map