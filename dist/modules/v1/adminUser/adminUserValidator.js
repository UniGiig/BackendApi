"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserList = exports.login = exports.changePassword = exports.verifyToken = exports.changeForgotPassword = exports.forgotPassword = exports.profile = exports.signup = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
exports.signup = (0, celebrate_1.celebrate)({
    body: celebrate_1.Joi.object({
        email: celebrate_1.Joi.string().allow('').email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(constant_1.CONSTANT.REGEX.EMAIL).lowercase().trim().optional(),
        password: celebrate_1.Joi.string().pattern(constant_1.CONSTANT.REGEX.PASSWORD).required(),
        // name: Joi.string().alphanum().required().min(3),
        name: celebrate_1.Joi.string().regex(constant_1.CONSTANT.REGEX.NAME).min(3).required(),
        gender: celebrate_1.Joi.number().optional().valid(constant_1.CONSTANT.GENDER.MALE, constant_1.CONSTANT.GENDER.FEMALE, constant_1.CONSTANT.GENDER.OTHER),
        imageUrl: celebrate_1.Joi.string().allow('').trim().optional(),
        // timezone: Joi.number().required(),
        countryCode: celebrate_1.Joi.string().allow('').optional().regex(constant_1.CONSTANT.REGEX.COUNTRY_CODE),
        phoneNumber: celebrate_1.Joi.number().min(10000000).max(1000000000000000 - 1).optional(),
        otpHash: celebrate_1.Joi.string().allow('').optional(),
        deviceToken: celebrate_1.Joi.string().trim().allow('').optional(),
        voipToken: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceModel: celebrate_1.Joi.string().trim().allow('').optional(),
        uuid: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceType: celebrate_1.Joi.number().valid(constant_1.CONSTANT.DEVICE_TYPE.IOS, constant_1.CONSTANT.DEVICE_TYPE.ANDROID, constant_1.CONSTANT.DEVICE_TYPE.WEB).optional()
    })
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
        email: celebrate_1.Joi.string().allow('').email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(constant_1.CONSTANT.REGEX.EMAIL).lowercase().trim().optional().messages({
            "string.email": `Please check the format of your email`,
            "string.regex.base": `Please check the format of your email`
        })
    }
});
exports.changeForgotPassword = (0, celebrate_1.celebrate)({
    body: {
        password: celebrate_1.Joi.string().required(),
        accessToken: celebrate_1.Joi.string().required(),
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
        password: celebrate_1.Joi.string().required()
    }
});
exports.login = (0, celebrate_1.celebrate)({
    body: celebrate_1.Joi.object({
        email: celebrate_1.Joi.string().email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(constant_1.CONSTANT.REGEX.EMAIL).lowercase().trim().required(),
        password: celebrate_1.Joi.string().required(),
        deviceToken: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceModel: celebrate_1.Joi.string().trim().allow('').optional(),
        deviceType: celebrate_1.Joi.number().optional()
    })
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
//# sourceMappingURL=adminUserValidator.js.map