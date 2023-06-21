"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAction = exports.validateLoginWithOtp = exports.validateLogin = exports.changeForgetPassword = exports.resendOtp = exports.commonVerifyOtp = exports.VerifyOtp = exports.changePassword = exports.validateNonAddedUsers = exports.validateAddedUsers = exports.validateOffer = exports.validateAddOffers = exports.validateAdminOfferList = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
exports.validateAdminOfferList = (0, celebrate_1.celebrate)({
    body: {
        pageNo: utils_1.fieldsValidator.pageNo,
        limit: utils_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional(),
        sortBy: celebrate_1.Joi.string().optional().valid("startDate", "name", "endDate", "minCart", "maxDiscount"),
        sortOrder: utils_1.fieldsValidator.sortOrder,
        fromDate: utils_1.fieldsValidator.fromDate,
        toDate: utils_1.fieldsValidator.toDate,
        status: utils_1.fieldsValidator.status["optional"],
        storeId: celebrate_1.Joi.string().optional(),
        jMartId: celebrate_1.Joi.string().optional(),
        fromCart: celebrate_1.Joi.number().optional(),
        toCart: celebrate_1.Joi.number().optional(),
        validFrom: celebrate_1.Joi.number().optional(),
        validTo: celebrate_1.Joi.number().optional(),
        fromDiscount: celebrate_1.Joi.number().optional(),
        toDiscount: celebrate_1.Joi.number().optional(),
        discountType: celebrate_1.Joi.string().optional().valid(constant_1.CONSTANT.DISCOUNT_TYPE.DISCOUNT, constant_1.CONSTANT.DISCOUNT_TYPE.CASHBACK, constant_1.CONSTANT.DISCOUNT_TYPE.PRODUCT, constant_1.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT)
    }
});
exports.validateAddOffers = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string().optional(),
        offerTitle: celebrate_1.Joi.string().optional(),
        details: celebrate_1.Joi.string().optional(),
        isVisible: celebrate_1.Joi.boolean().optional(),
        offerOn: celebrate_1.Joi.array().optional(),
        userIds: celebrate_1.Joi.array().optional(),
        startDate: celebrate_1.Joi.number().optional(),
        endDate: celebrate_1.Joi.number().optional(),
        minAmount: celebrate_1.Joi.number().optional(),
        discount: celebrate_1.Joi.number().optional(),
        discountType: celebrate_1.Joi.string().required().valid(constant_1.CONSTANT.DISCOUNT_TYPE.DISCOUNT, constant_1.CONSTANT.DISCOUNT_TYPE.CASHBACK, constant_1.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT, constant_1.CONSTANT.DISCOUNT_TYPE.PRODUCT),
        showOfferType: celebrate_1.Joi.string().trim().optional(),
        productIds: celebrate_1.Joi.when("discountType", { is: constant_1.CONSTANT.DISCOUNT_TYPE.PRODUCT, then: celebrate_1.Joi.array().items(utils_1.fieldsValidator.productId).required() }),
        maxDiscount: celebrate_1.Joi.string().optional(),
        status: celebrate_1.Joi.string().optional().valid(constant_1.CONSTANT.STATUS.INACTIVE, constant_1.CONSTANT.STATUS.ACTIVE),
        offerProducts: celebrate_1.Joi.object({
            productId: celebrate_1.Joi.string().required(),
            productName: celebrate_1.Joi.string().required(),
            images: celebrate_1.Joi.array().items(celebrate_1.Joi.string()).required(),
            priceType: celebrate_1.Joi.string().required(),
            productType: celebrate_1.Joi.string().optional(),
            price: celebrate_1.Joi.number().optional(),
            packetSize: celebrate_1.Joi.number().optional(),
            packetNo: celebrate_1.Joi.number().optional(),
        }).optional(),
        userCodeLimit: celebrate_1.Joi.number().optional(),
        brand: celebrate_1.Joi.object({
            brandId: celebrate_1.Joi.string().allow().trim().regex(constant_1.CONSTANT.REGEX.MONGO_ID).optional(),
            name: celebrate_1.Joi.string().allow("").trim().default("").optional()
        }).optional()
    }
});
exports.validateOffer = (0, celebrate_1.celebrate)({
    query: {
        offerId: utils_1.fieldsValidator.offerIdMongo,
        price: celebrate_1.Joi.number().required()
    }
});
exports.validateAddedUsers = (0, celebrate_1.celebrate)({
    query: {
        offerId: utils_1.fieldsValidator.Id["required"],
        pageNo: utils_1.fieldsValidator.pageNo,
        limit: utils_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional().description("Search by firstName, middleName, lastName, email"),
        sortBy: celebrate_1.Joi.string().trim().lowercase().valid("firstName", "middleName", "lastName", "dob", "created").optional().description("firstName, middleName, lastName, dob, created"),
        sortOrder: utils_1.fieldsValidator.sortOrder,
        status: utils_1.fieldsValidator.status["optional"],
        fromDate: utils_1.fieldsValidator.fromDate,
        toDate: utils_1.fieldsValidator.toDate
    }
});
exports.validateNonAddedUsers = (0, celebrate_1.celebrate)({
    query: {
        offerId: utils_1.fieldsValidator.Id["required"],
        pageNo: utils_1.fieldsValidator.pageNo,
        limit: utils_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional().description("Search by firstName, middleName, lastName, email"),
        sortBy: celebrate_1.Joi.string().trim().lowercase().valid("firstName", "middleName", "lastName", "dob", "created").optional().description("firstName, middleName, lastName, dob, created"),
        sortOrder: utils_1.fieldsValidator.sortOrder,
        status: utils_1.fieldsValidator.status["optional"],
        fromDate: utils_1.fieldsValidator.fromDate,
        toDate: utils_1.fieldsValidator.toDate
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
exports.validateAction = (0, celebrate_1.celebrate)({
    body: {
        status: utils_1.fieldsValidator.status['required'],
        //Id: fieldsValidator.Id['required']
    }
});
//# sourceMappingURL=offerValidator.js.map