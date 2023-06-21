"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserList = exports.validateLoginWithOtp = exports.validateLogin = exports.changeForgetPassword = exports.resendOtp = exports.commonVerifyOtp = exports.VerifyOtp = exports.changePassword = exports.validateMultiBlock = exports.validateBlockUser = exports.validateDeleteUser = exports.validateUserDetail = exports.verifyToken = exports.changeForgotPassword = exports.forgotPassword = exports.profile = exports.validateListing = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
exports.validateListing = (0, celebrate_1.celebrate)({
    query: {
        paymentMode: celebrate_1.Joi.string().optional(),
        pageNo: utils_1.fieldsValidator.pageNo,
        limit: utils_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional(),
        fromDate: utils_1.fieldsValidator.fromDate,
        toDate: utils_1.fieldsValidator.toDate,
        fromAmount: celebrate_1.Joi.number().optional(),
        toAmount: celebrate_1.Joi.number().optional(),
        sortBy: celebrate_1.Joi.string().trim().valid("orderCreated", "orderId", "totalItems", "totalPrice").optional().description("orderId, orderCreated"),
        sortOrder: utils_1.fieldsValidator.sortOrder,
        paymentStatus: celebrate_1.Joi.string().optional().valid(...Object.values(constant_1.CONSTANT.PAYMENT_STATUS)),
        status: celebrate_1.Joi.string().optional().valid(constant_1.CONSTANT.ORDER_STATUS.PENDING, constant_1.CONSTANT.ORDER_STATUS.ACCEPT, constant_1.CONSTANT.ORDER_STATUS.REJECT, constant_1.CONSTANT.ORDER_STATUS.CANCEL_BY_USER, constant_1.CONSTANT.ORDER_STATUS.PAYMENT_REQUEST, constant_1.CONSTANT.ORDER_STATUS.COMPLETED, constant_1.CONSTANT.ORDER_STATUS.ASSIGNED, constant_1.CONSTANT.ORDER_STATUS.DELIVERED).description("pending  ,accept ,reject ,cancelByUser ,cancelByHawker ,paymentRequest ,completed ,delivered ,autoReject , assigned"),
    }
});
exports.profile = (0, celebrate_1.celebrate)({
    body: {
        name: celebrate_1.Joi.string().regex(constant_1.CONSTANT.REGEX.NAME).allow('').optional(),
        imageUrl: celebrate_1.Joi.string().allow('').trim().optional(),
        deviceToken: celebrate_1.Joi.string().trim().allow('').optional(),
        voipToken: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceModel: celebrate_1.Joi.string().trim().allow('').optional(),
        uuid: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceType: celebrate_1.Joi.number().valid(constant_1.CONSTANT.DEVICE_TYPE.IOS, constant_1.CONSTANT.DEVICE_TYPE.ANDROID, constant_1.CONSTANT.DEVICE_TYPE.WEB).optional()
    }
});
exports.forgotPassword = (0, celebrate_1.celebrate)({
    body: {
        email: utils_1.fieldsValidator.email['optional'],
        countryCode: utils_1.fieldsValidator.countryCode['optional'],
        mobileNo: utils_1.fieldsValidator.mobileNo['optional']
    }
});
exports.changeForgotPassword = (0, celebrate_1.celebrate)({
    body: {
        actionId: utils_1.fieldsValidator.actionId,
        userId: utils_1.fieldsValidator.userId["required"],
        password: celebrate_1.Joi.string().required(),
        deviceId: utils_1.fieldsValidator.deviceId
    }
});
exports.verifyToken = (0, celebrate_1.celebrate)({
    body: {
        token: celebrate_1.Joi.string().required()
    }
});
exports.validateUserDetail = (0, celebrate_1.celebrate)({
    query: {
        userId: celebrate_1.Joi.string().required()
    }
});
exports.validateDeleteUser = (0, celebrate_1.celebrate)({
    params: {
        userId: celebrate_1.Joi.string().required()
    }
});
exports.validateBlockUser = (0, celebrate_1.celebrate)({
    body: {
        status: utils_1.fieldsValidator.status["required"]
    }
});
exports.validateMultiBlock = (0, celebrate_1.celebrate)({
    body: {
        userIds: celebrate_1.Joi.array().items(utils_1.fieldsValidator.userId["required"]).required(),
        status: utils_1.fieldsValidator.status["required"]
    }
});
exports.changePassword = (0, celebrate_1.celebrate)({
    body: {
        oldPassword: celebrate_1.Joi.string().required(),
        password: celebrate_1.Joi.string().required(),
        deviceId: utils_1.fieldsValidator.deviceId
    }
});
exports.VerifyOtp = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["optional"],
        mobileNo: utils_1.fieldsValidator.mobileNo["optional"],
        email: utils_1.fieldsValidator.email["optional"],
        otp: utils_1.fieldsValidator.otp,
        actionType: utils_1.fieldsValidator.actionType,
        actionId: utils_1.fieldsValidator.actionId,
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken
    }
});
exports.commonVerifyOtp = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        otp: utils_1.fieldsValidator.otp
    }
});
exports.resendOtp = (0, celebrate_1.celebrate)({
    body: {
        email: utils_1.fieldsValidator.email["optional"],
        countryCode: utils_1.fieldsValidator.countryCode["optional"],
        mobileNo: utils_1.fieldsValidator.mobileNo["optional"],
        actionType: utils_1.fieldsValidator.actionType,
        actionId: utils_1.fieldsValidator.actionId
    }
});
exports.changeForgetPassword = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        password: utils_1.fieldsValidator.password["required"],
    }
});
exports.validateLogin = (0, celebrate_1.celebrate)({
    body: {
        email: utils_1.fieldsValidator.email["optional"],
        countryCode: utils_1.fieldsValidator.countryCode["optional"],
        mobileNo: utils_1.fieldsValidator.mobileNo["optional"],
        password: utils_1.fieldsValidator.password["optional"],
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken
    }
});
exports.validateLoginWithOtp = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        otp: utils_1.fieldsValidator.otp,
        platform: utils_1.fieldsValidator.platform["required"],
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken
    }
});
exports.validateUserList = (0, celebrate_1.celebrate)({
    body: {
        pageNo: celebrate_1.Joi.number().default(1).optional().description("Page no"),
        limit: celebrate_1.Joi.number().default(20).optional().description("limit"),
        searchKey: celebrate_1.Joi.string().optional().description("Search by name, email"),
        sortBy: celebrate_1.Joi.string().trim().lowercase().valid("name", "dob", "created").optional().description("name, dob, created"),
        sortOrder: celebrate_1.Joi.number().optional().description("1 for asc, -1 for desc"),
        status: celebrate_1.Joi.string().optional()
    }
});
//# sourceMappingURL=AdminOrderValidator.js.map