"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        DUPLICATE_KEY_ERROR_CODE: 11000,
        PRODUCT_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Product with this name and category already exists.",
            "type": "PRODUCT_ALREADY_EXIST"
        }
    },
    SUCCESS: {
        PRODUCT_ADDED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Product added successfully.",
                "type": "PRODUCT_ADD",
                "data": data
            };
        },
        PRODUCT_ACTION: (status) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": `Product is ${status} successfully.`,
                "type": "PRODUCT_ACTION"
            };
        },
        PRODUCT_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Product updated successfully.",
            "type": "PRODUCT_UPDATED"
        },
        BULK_PRODUCT_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Product added successfully.",
            "type": "BULK_PRODUCT_ADD",
        },
        BULK_PRODUCT_PRICE_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Product price updated successfully.",
            "type": "BULK_PRODUCT_PRICE_ADDED",
        },
        STORE_PRODUCT_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Store stock up  successfully.",
            "type": "STORE_PRODUCT_UPDATED",
        },
        JMART_WASTE_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Waste & Short added successfully.",
            "type": "JMART_WASTE_ADDED",
        },
        STORE_WASTE_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Waste & Short added successfully.",
            "type": "STORE_WASTE_ADDED",
        },
    }
};
//# sourceMappingURL=productConstant.js.map