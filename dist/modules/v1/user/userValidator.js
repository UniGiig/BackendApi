"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserList = exports.validateLoginWithOtp = exports.validateLogin = exports.changeForgetPassword = exports.resendOtp = exports.commonVerifyOtp = exports.validatePushKey = exports.validateAddProfilePic = exports.validateStudentSetupFinish = exports.validateStudentSetupOtp = exports.validateStudentSetup = exports.validateFinishClientSignup = exports.VerifyOtp = exports.ClientSignup = exports.validateFinishStudentSignup = exports.VerifyEmailOtp = exports.StudentSignup = exports.changePassword = exports.validateMultiBlock = exports.validateBlockUser = exports.validateDeleteUser = exports.validateUserDetail = exports.verifyToken = exports.changeForgotPassword = exports.forgotPassword = exports.profile = exports.validateDeleteAddress = exports.validateEditAddress = exports.validateAddAddress = exports.validateEditUserByAdmin = exports.validateSignup = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
exports.validateSignup = (0, celebrate_1.celebrate)({
    body: {
        name: utils_1.fieldsValidator.name["minlength"],
        contactPerson: utils_1.fieldsValidator.name["minlength"],
        gstIn: celebrate_1.Joi.string().trim().min(5),
        panNo: celebrate_1.Joi.string().trim().min(5),
        email: utils_1.fieldsValidator.email["optional"],
        countryCode: utils_1.fieldsValidator.countryCode["optional"],
        mobileNo: utils_1.fieldsValidator.mobileNo["optional"],
        password: utils_1.fieldsValidator.password["required"],
        deviceId: utils_1.fieldsValidator.deviceId,
        deviceToken: utils_1.fieldsValidator.deviceToken,
        // distribution: Joi.string().optional(),
        transport: celebrate_1.Joi.string().optional(),
        salesStaf: celebrate_1.Joi.string().optional(),
        NoOFEmp: celebrate_1.Joi.string().optional(),
        customerGroup: celebrate_1.Joi.string().optional(),
        dispatchPlant: celebrate_1.Joi.string().allow("").optional(),
        transporterName: celebrate_1.Joi.string().optional(),
        cartridge: celebrate_1.Joi.string().allow("").optional(),
        transportationMode: celebrate_1.Joi.string().allow("").optional(),
        discount: celebrate_1.Joi.number().allow("").optional(),
        distributionArea: celebrate_1.Joi.string().allow("").optional(),
        constitutionApplication: celebrate_1.Joi.array().optional(),
        businessAssociations: celebrate_1.Joi.array().optional(),
        panImage: celebrate_1.Joi.string().optional(),
        gsTImage: celebrate_1.Joi.string().optional(),
        address: celebrate_1.Joi.object({
            address: utils_1.fieldsValidator.address,
            landmark: utils_1.fieldsValidator.landmark,
            houseNo: utils_1.fieldsValidator.houseNo,
            state: utils_1.fieldsValidator.state,
            district: celebrate_1.Joi.string().allow(""),
            city: utils_1.fieldsValidator.city,
            pincode: utils_1.fieldsValidator.pincode
        }).optional()
    }
});
exports.validateEditUserByAdmin = (0, celebrate_1.celebrate)({
    body: {
        Id: utils_1.fieldsValidator.userId["required"],
        name: utils_1.fieldsValidator.name["minlength"],
        contactPerson: utils_1.fieldsValidator.name["minlength"],
        gstIn: celebrate_1.Joi.string().trim().allow("").optional(),
        panNo: celebrate_1.Joi.string().trim().allow("").optional(),
        email: utils_1.fieldsValidator.email["optional"],
        countryCode: utils_1.fieldsValidator.countryCode["optional"],
        mobileNo: utils_1.fieldsValidator.mobileNo["optional"],
        priceGroup: celebrate_1.Joi.string().optional(),
        productCategory: celebrate_1.Joi.string().optional(),
        customerGroup: celebrate_1.Joi.string().optional(),
        dispatchPlant: celebrate_1.Joi.string().allow("").optional(),
        transportationMode: celebrate_1.Joi.string().allow("").optional(),
        cartridge: celebrate_1.Joi.string().allow("").optional(),
        discount: celebrate_1.Joi.number().allow("").optional(),
        distributionArea: celebrate_1.Joi.string().allow("").optional(),
        transporterName: celebrate_1.Joi.string().allow("").optional(),
        userCode: celebrate_1.Joi.string().allow("").optional(),
        password: celebrate_1.Joi.string().optional(),
        status: celebrate_1.Joi.string().valid(constant_1.CONSTANT.STATUS.ACTIVE, constant_1.CONSTANT.STATUS.BLOCKED, constant_1.CONSTANT.STATUS.INACTIVE).optional(),
    }
});
exports.validateAddAddress = (0, celebrate_1.celebrate)({
    body: {
        address: utils_1.fieldsValidator.address,
        landmark: utils_1.fieldsValidator.landmark,
        houseNo: utils_1.fieldsValidator.houseNo,
        state: utils_1.fieldsValidator.state,
        district: celebrate_1.Joi.string().allow(""),
        city: utils_1.fieldsValidator.city,
        pincode: utils_1.fieldsValidator.pincode
    }
});
exports.validateEditAddress = (0, celebrate_1.celebrate)({
    body: {
        addressId: utils_1.fieldsValidator.addressId,
        address: utils_1.fieldsValidator.address,
        landmark: utils_1.fieldsValidator.landmark,
        houseNo: utils_1.fieldsValidator.houseNo,
        state: utils_1.fieldsValidator.state,
        district: celebrate_1.Joi.string().allow(""),
        city: utils_1.fieldsValidator.city,
        pincode: utils_1.fieldsValidator.pincode
    }
});
exports.validateDeleteAddress = (0, celebrate_1.celebrate)({
    query: {
        addressId: utils_1.fieldsValidator.addressId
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
        userId: celebrate_1.Joi.string()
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
exports.StudentSignup = (0, celebrate_1.celebrate)({
    body: {
        // Same code - need to customize regex
        email: celebrate_1.Joi.string()
            .trim()
            .lowercase()
            .email()
            .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.edu$/)
            .required(),
        password: utils_1.fieldsValidator.password['required'],
        platform: celebrate_1.Joi.string().valid("ios", "android").required()
    }
});
exports.VerifyEmailOtp = (0, celebrate_1.celebrate)({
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
exports.ClientSignup = (0, celebrate_1.celebrate)({
    body: {
        countryCode: utils_1.fieldsValidator.countryCode["required"],
        mobileNo: utils_1.fieldsValidator.mobileNo["required"],
        platform: celebrate_1.Joi.string().valid("ios", "android")
    }
});
exports.VerifyOtp = (0, celebrate_1.celebrate)({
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