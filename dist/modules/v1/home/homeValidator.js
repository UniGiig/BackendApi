"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserList = exports.validateLoginWithOtp = exports.validateLogin = exports.changeForgetPassword = exports.resendOtp = exports.commonVerifyOtp = exports.VerifyOtp = exports.changePassword = exports.verifyToken = exports.changeForgotPassword = exports.forgotPassword = exports.validateWithdrawal = exports.validateRecharge = void 0;
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
exports.validateRecharge = (0, celebrate_1.celebrate)({
    body: {
        amount: celebrate_1.Joi.number().required(),
        referenceNo: celebrate_1.Joi.string().trim().optional()
    }
});
exports.validateWithdrawal = (0, celebrate_1.celebrate)({
    body: {
        amount: celebrate_1.Joi.number().required(),
        password: utils_1.fieldsValidator.password['required'],
        fee: celebrate_1.Joi.number().required(),
        bankAccountId: celebrate_1.Joi.string().trim().required(),
        deviceId: utils_1.fieldsValidator.deviceId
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
        deviceToken: utils_1.fieldsValidator.deviceToken,
        platform: utils_1.fieldsValidator.platform["required"]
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
//# sourceMappingURL=homeValidator.js.map