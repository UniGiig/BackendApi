"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config/constant");
exports.MESSAGES = {
    ERROR: {
        SORRY_INVAILID_OFFER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Invailid offer",
            "type": "SORRY_INVAILID_OFFER",
        },
        STOCK_NOT_AVAILABLE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Product stock is not available",
            "type": "STOCK_NOT_AVAILABLE",
        },
        INVALID_OTP: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Wrong OTP entered",
            "type": "INVALID_OTP"
        },
        ALREADY_ONGOING_REQUEST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, you have already ongoing requests",
            "type": "ALREADY_ONGOING_REQUEST",
        },
        SORRY_COUPON_LIMIT_EXCEED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Coupon use limit exceed",
            "type": "SORRY_COUPON_LIMIT_EXCEED"
        },
        APPLIED_WRONG_WALLET_AMOUNT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Applied wallet amount should not be greater then your wallet amount",
            "type": "APPLIED_WRONG_WALLET_AMOUNT"
        },
        SORRY_WE_ARE_NOT_AVAIL_FOR_SERVICE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, We are not available for service on the selected date",
            "type": "SORRY_WE_ARE_NOT_AVAIL_FOR_SERVICE"
        },
        ORDER_NOT_EXISTS: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Order with given orderId not exists",
            "type": "ORDER_NOT_EXISTS"
        },
        ORDER_ALREADY_DELIVERED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Order is already delivered, Please contact to the support team",
            "type": "ORDER_NOT_EXISTS"
        },
        SUBORDER_ALREADY_CREATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Order is already created. Please review invoice",
            "type": "SUBORDER_ALREADY_CREATED"
        },
        ORDER_ALREADY_CANCELED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Order has been already cancelled, Please contact to the support team",
            "type": "ORDER_ALREADY_CANCELED"
        },
        PAYMENT_NOT_SETTELED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Payment is pending from the bank, please wait for some time.",
            "type": "PAYMENT_NOT_SETTELED"
        },
        SOMETHING_WENT_WRONG: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Something went wrong with the order, Please restart order process",
            "type": "SOMETHING_WENT_WRONG"
        },
        PRICE_MISMATCH: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
                "message": "Price of products has been updated, Please review before continue",
                "type": "PRICE_MISMATCH",
                "data": data
            };
        },
        CART_CAPTAIN_NOT_FOUND: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, Cart captain does not exist in our record",
            "type": "CART_CAPTAIN_NOT_FOUND"
        },
        CART_CAPTAIN_NOT_AVAILABE: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, The Cart captain you are looking for is not availabe.",
            "type": "CART_CAPTAIN_NOT_AVAILABE"
        },
        NO_ADDRESS_ADDED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Sorry, no default address added. Please add your default address",
            "type": "NO_ADDRESS_ADDED"
        }
    },
    SUCCESS: {
        SCHEDULE_ADDED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Scheduled successfully.",
                "type": "SCHEDULE_REQUEST",
                "data": data
            };
        },
        ORDER_CREATED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Order created successfully.",
                "type": "ORDER_CREATED",
                "data": data
            };
        },
        REQUEST_CREATED_SUCCESSFULLY: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Request created successfully.",
                "type": "ORDER_CREATED",
                "data": data
            };
        },
        ORDER_UPDATED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Order updated successfully.",
                "type": "ORDER_CREATED",
                "data": data
            };
        },
        HAWKER_FEEDBACK: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Thank you for your valuable feedback.",
            "type": "HAWKER_FEEDBACK"
        },
        USER_FEEDBACK: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Thank you for your valuable feedback.",
            "type": "USER_FEEDBACK"
        },
        STORE_ORDER_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Order updated Successfully",
            "type": "STORE_ORDER_UPDATED"
        },
        ORDER_ASSIGN: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Order Assigned Successfully",
            "type": "ORDER_ASSIGN"
        },
        PRODUCT_NOT_AVAILBLE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
                "message": "Sorry product is not availble in stock",
                "type": "PRODUCT_NOT_AVAILBLE",
                "data": data
            };
        },
        ORDER_REASSIGN: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Order Reassigned Successfully",
            "type": "ORDER_REASSIGN"
        },
        ORDER_UNASSIGN: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "Cannot Reassigned",
            "type": "ORDER_REASSIGN"
        },
        ORDER_REJECT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Order Rejected Successfully",
            "type": "ORDER_REJECT"
        },
        ORDER_COMPLETED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
                "message": "Order Completed Successfully",
                "type": "ORDER_COMPLETED",
                "data": data
            };
        },
        ORDER_ACCEPTED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Order accepted and Cart Captain assigned successfully",
            "type": "ORDER_ACCEPTED"
        },
        OTP_VERIFIED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "OTP verified successfully.",
                "type": "OTP_VERIFIED",
                "data": data
            };
        },
    }
};
//# sourceMappingURL=orderConstant.js.map