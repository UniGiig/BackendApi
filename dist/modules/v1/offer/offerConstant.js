"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
    ERROR: {
        SORRY_INVAILID_OFFER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "The selected product is already in other offer",
            "type": "SORRY_INVAILID_OFFER",
        },
        OFFER_NOT_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Offer does not exist",
            "type": "OFFER_NOT_EXIST",
        },
    },
    SUCCESS: {
        SORRY_INVAILID_OFFER: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Sorry, Invailid offer",
                "type": "SORRY_INVAILID_OFFER",
                "data": data
            };
        },
        SORRY_COUPON_LIMIT_EXCEED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Sorry, Coupon use limit exceed",
                "type": "SORRY_COUPON_LIMIT_EXCEED",
                "data": data
            };
        },
        OFFER_ACTION: (status) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": `Offer is ${status} successfully.`,
                "type": "OFFER_ACTION"
            };
        },
        OFFER_CREATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Offer created successfully",
            "type": "OFFER_CREATED",
        },
        OFFER_ACCEPT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Offer accepted successfully",
            "type": "OFFER_CREATED",
        },
        OFFER_REJECT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Offer rejected successfully",
            "type": "OFFER_CREATED",
        },
        OFFER_STATUS_ACTIVE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Status active successfully",
            "type": "OFFER_CREATED",
        },
        OFFER_STATUS_INACTIVE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Status inactive successfully",
            "type": "OFFER_CREATED",
        },
        OFFER_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Offer updated successfully",
            "type": "OFFER_UPDATED",
        },
        USER_DELETED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "User deleted from offer successfully",
            "type": "OFFER_UPDATED",
        },
    }
};
//# sourceMappingURL=offerConstant.js.map