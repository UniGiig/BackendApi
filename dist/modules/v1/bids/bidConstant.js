"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        DUPLICATE_KEY_ERROR_CODE: 11000,
        BID_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "BID with this name and category already exists.",
            "type": "BID_ALREADY_EXIST"
        },
        NOT_AUCTION_PRODUCT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "The selected product is not auction product, Please select the correct product",
            "type": "NOT_AUCTION_PRODUCT"
        },
        PRODUCT_NOT_FOUND: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "The product not found.",
            "type": "PRODUCT_NOT_FOUND"
        },
        INVAILID_BID_PRICE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "The bid price is less then minimum bid amount ",
            "type": "INVAILID_BID_PRICE"
        },
        MINIMUM_BID_AMOUNT: (amount) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
                "message": `The bid amount should be greater then ${amount}`,
                "type": "INVAILID_BID_PRICE"
            };
        },
    },
    SUCCESS: {
        BID_ADDED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "BID added successfully.",
                "type": "BID_ADD",
                "data": data
            };
        },
        BID_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "BID updated successfully.",
            "type": "BID_UPDATED"
        },
        BULK_BID_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "BID added successfully.",
            "type": "BULK_BID_ADD",
        },
        BULK_BID_PRICE_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "BID price updated successfully.",
            "type": "BULK_BID_PRICE_ADDED",
        },
        STORE_BID_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Store stock up  successfully.",
            "type": "STORE_BID_UPDATED",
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
//# sourceMappingURL=bidConstant.js.map