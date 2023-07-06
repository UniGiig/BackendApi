"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const config = require("../../../config");
const userConstant = require("./userConstant");
const TwilioManager_1 = require("../../../lib/TwilioManager");
const userDao_1 = require("./userDao");
const tokenManger = require("../../../utils/tokenManager");
const userModel_1 = require("./userModel");
const utils_1 = require("../../../utils");
class UserController {
    async studentSignup(params) {
        try {
            const user = await userDao_1.userDao.studentSignup(params);
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                (0, TwilioManager_1.sendEmailOTP)(params.email);
            }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: userModel_1.UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            });
            return userConstant.MESSAGES.SUCCESS.SIGNUP({
                token: jwt
            });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async verifyEmailOtp(params) {
        try {
            if (params.userData.email !== params.email) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = (0, TwilioManager_1.verifyEmailOTP)(params.email, Number(params.otp));
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            await userDao_1.userDao.updateUser({ isEmailVerified: true }, params.userData);
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_VERIFIED({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async finishStudentSignup(params) {
        try {
            await userDao_1.userDao.finishStudentSignup(params);
            return userConstant.MESSAGES.SUCCESS.UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async clientSignup(params) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                (0, TwilioManager_1.sendOTP)(params.mobileNo, params.countryCode);
            }
            // For code simplicity, it is much easier to just add something here. 
            const user = await userDao_1.userDao.clientSignup(params);
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: userModel_1.UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            });
            return userConstant.MESSAGES.SUCCESS.SIGNUP({
                token: jwt
            });
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    /**
     * @function Verify Otp
     */
    async verifyOtp(params) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = (0, TwilioManager_1.verifyOTP)(params.mobileNo, params.countryCode, Number(params.otp));
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            const user = await userDao_1.userDao.updateUser({ isMobileVerified: true }, params.userData);
            if (user.status === config.CONSTANT.STATUS.PENDING) {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({ userSignup: false });
            }
            else {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({ userSignup: true });
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async finishClientSignup(params) {
        try {
            await userDao_1.userDao.updateUser({
                firstName: params.firstName,
                lastName: params.lastName,
                addresss: params.address,
                isPushNotification: !!params.pushNotificationKey,
                pushNotificationKey: params.pushNotificationKey,
                status: config.CONSTANT.STATUS.INACTIVE
            }, params.userData);
            return userConstant.MESSAGES.SUCCESS.UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async studentLogin(params) {
        try {
            const user = await userDao_1.userDao.findUserByEmailOrMobileNo({ email: params.email });
            if (user.status === config.CONSTANT.STATUS.PENDING) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
            }
            // Check the hash either way - time based attacks
            const hash = user ? user.password : '';
            if (await (0, utils_1.verifyHash)(params.password, hash)) {
                const token = tokenManger.generateUserToken({
                    type: config.CONSTANT.TOKEN_TYPE.USER_LOGIN,
                    object: {
                        _id: user.id,
                        accountLevel: userModel_1.UserType.student,
                        platform: params.platform
                    }
                });
                return userConstant.MESSAGES.SUCCESS.LOGIN({ token });
            }
            else {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
            }
        }
        catch (error) {
            return Promise.reject(error);
            // Kept her for future usage
            return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
        }
    }
}
exports.UserController = UserController;
exports.userController = new UserController();
//# sourceMappingURL=userController.js.map