"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserList = exports.validateLoginWithOtp = exports.validateLogin = exports.changeForgetPassword = exports.resendOtp = exports.commonVerifyOtp = exports.validatePushKey = exports.validateAddProfilePic = exports.validateStudentSetupFinish = exports.validateStudentSetupOtp = exports.validateStudentSetup = exports.validateFinishClientSignup = exports.verifyOtp = exports.clientSignup = exports.validateFinishStudentSignup = exports.verifyEmailOtp = exports.studentSignup = exports.changePassword = exports.validateMultiBlock = exports.validateBlockUser = exports.validateDeleteUser = exports.validateProfile = exports.validateUserDetail = exports.resetPassword = exports.verifyResetPasswordOTP = exports.requestResetPassword = exports.verifyToken = exports.changeForgotPassword = exports.forgotPassword = exports.profile = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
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
exports.requestResetPassword = (0, celebrate_1.celebrate)({
    body: {
        email: celebrate_1.Joi.string().email()
    }
});
exports.verifyResetPasswordOTP = (0, celebrate_1.celebrate)({
    body: {
        email: celebrate_1.Joi.string().email(),
        otp: celebrate_1.Joi.string(),
        platform: celebrate_1.Joi.string().default("ios").valid("ios", "android").optional(),
    }
});
exports.resetPassword = (0, celebrate_1.celebrate)({
    body: {
        email: celebrate_1.Joi.string(),
        password: celebrate_1.Joi.string(),
    }
});
exports.validateUserDetail = (0, celebrate_1.celebrate)({
    query: {
        userId: celebrate_1.Joi.string()
    }
});
exports.validateProfile = (0, celebrate_1.celebrate)({
    body: {
        firstName: celebrate_1.Joi.string().min(3).required(),
        lastName: celebrate_1.Joi.string().allow(""),
        aboutYourSelf: celebrate_1.Joi.string().allow(""),
        address: celebrate_1.Joi.string().allow("")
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
exports.studentSignup = (0, celebrate_1.celebrate)({
    body: {
        // Same code - need to customize regex
        email: celebrate_1.Joi.string()
            .trim()
            .lowercase()
            .email()
            // .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.edu$/)
            .required(),
        password: utils_1.fieldsValidator.password['required'],
        platform: celebrate_1.Joi.string().default("ios").valid("ios", "android").optional(),
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken
    }
});
exports.verifyEmailOtp = (0, celebrate_1.celebrate)({
    body: {
        email: utils_1.fieldsValidator.email['required'],
        otp: utils_1.fieldsValidator.otp
    }
});
exports.validateFinishStudentSignup = (0, celebrate_1.celebrate)({
    body: {
        categories: celebrate_1.Joi.array().unique()
    }
});
exports.clientSignup = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        platform: celebrate_1.Joi.string().default("ios").valid("ios", "android").optional(),
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken
    }
});
exports.verifyOtp = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        otp: utils_1.fieldsValidator.otp,
    }
});
exports.validateFinishClientSignup = (0, celebrate_1.celebrate)({
    body: {
        firstName: celebrate_1.Joi.string().required(),
        lastName: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().required(),
        pushNotificationKey: celebrate_1.Joi.string()
    }
});
exports.validateStudentSetup = (0, celebrate_1.celebrate)({
    body: {
        firstName: celebrate_1.Joi.string().required(),
        lastName: celebrate_1.Joi.string().required(),
        countryCode: utils_1.fieldsValidator.countryCode['required'],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        linkedInURL: celebrate_1.Joi.string().regex(/http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/).message("LinkedIn URL incorrect").optional(),
        // zipcode: Joi.number().min(10 ** 4).max(10 ** 5 - 1).required()
        // New examples that now work 01867 and 01867-3665
        zipcode: celebrate_1.Joi.string().regex(/^[0-9]{5}(-[0-9]{4})?$/)
    }
});
exports.validateStudentSetupOtp = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode['required'],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        otp: utils_1.fieldsValidator.otp
    }
});
exports.validateStudentSetupFinish = (0, celebrate_1.celebrate)({
    body: {
        about: celebrate_1.Joi.string().required()
    }
});
exports.validateAddProfilePic = (0, celebrate_1.celebrate)({
    body: {
        profilePicURL: celebrate_1.Joi.string().required(),
    }
});
exports.validatePushKey = (0, celebrate_1.celebrate)({
    body: {
        pushKey: celebrate_1.Joi.string().required()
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
        platform: utils_1.fieldsValidator.platform["optional"],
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
//# sourceMappingURL=userValidator.js.map