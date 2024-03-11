"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const config = require("../../../config");
const userConstant = require("./userConstant");
// import { sendEmailOTP, sendOTP, verifyEmailOTP, verifyOTP } from "../../../lib/TwilioManager";
const userDao_1 = require("./userDao");
const tokenManger = require("../../../utils/tokenManager");
const userModel_1 = require("./userModel");
const utils_1 = require("../../../utils");
const SmsManager_1 = require("./../../../lib/SmsManager");
const MailManager_1 = require("./../../../lib/MailManager");
const appUtils = require("../../../utils/appUtils");
const userConstant_1 = require("./userConstant");
const MESSAGE_CONSTANTS = require("../../../config/message.constant");
const loginHistory_1 = require("../loginHistory");
const tokenManager_1 = require("../../../utils/tokenManager");
class UserController {
    async studentSignup(params) {
        try {
            const existingUser = await userDao_1.userDao.getUserByEmail(params);
            if ((existingUser === null || existingUser === void 0 ? void 0 : existingUser.status) === config.CONSTANT.STATUS.ACTIVE || (existingUser === null || existingUser === void 0 ? void 0 : existingUser.status) === config.CONSTANT.STATUS.INACTIVE) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.EMAIL_ALREADY_EXIST);
            }
            params.hash = await appUtils.encryptHashPassword(params.password);
            const otp = await appUtils.getRandomOtp();
            let user = {};
            if ((existingUser === null || existingUser === void 0 ? void 0 : existingUser.status) === config.CONSTANT.STATUS.PENDING) {
                params.userId = existingUser._id;
                user = await userDao_1.userDao.modifyUser(Object.assign(Object.assign({}, params), { otp }));
            }
            else {
                user = await userDao_1.userDao.createUser(Object.assign(Object.assign({}, params), { otp }));
            }
            // if (config.SERVER.ENVIRONMENT !== "development") {
            MailManager_1.mailManager.sendStudentSignup({
                email: params.email,
                otp
            });
            // }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: userModel_1.UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            });
            await loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": user._id });
            if (!(params === null || params === void 0 ? void 0 : params.userId)) {
                params.userId = user === null || user === void 0 ? void 0 : user.id;
            }
            console.log("Save login histories params =>", params);
            loginHistory_1.loginHistoryDao.createUserLoginHistory(params);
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
            const user = await userDao_1.userDao.findUserById(params.userData);
            if (user === null || user === void 0 ? void 0 : user.isEmailVerified) {
                return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_ALREADY_VERIFIED({});
            }
            if ((user === null || user === void 0 ? void 0 : user.email) !== params.email) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            // if (config.SERVER.ENVIRONMENT === "development" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }
            if (user.otp !== params.otp) {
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
            const existingUser = await userDao_1.userDao.getUserByMobileNo(params);
            const otp = await appUtils.getRandomOtp();
            params.otp = otp;
            // if (config.SERVER.ENVIRONMENT !== "development") {
            SmsManager_1.smsManager.sendOtpMessage(params.countryCode, params.mobileNo, otp);
            // }
            params.userType = config.CONSTANT.USER_TYPES.client;
            params.fullMobileNo = params.countryCode + params.mobileNo;
            let user = {};
            if (!existingUser) {
                user = await userDao_1.userDao.createUser(params);
            }
            else {
                user = existingUser;
                params.userId = existingUser._id;
                await userDao_1.userDao.modifyUser(params);
            }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user._id,
                    accountLevel: config.CONSTANT.USER_TYPES.client,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            });
            await loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": user._id });
            loginHistory_1.loginHistoryDao.createUserLoginHistory(params);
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
            const user = await userDao_1.userDao.findUserById(params.userData);
            // if (user?.isMobileVerified) {
            //     return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_ALREADY_VERIFIED({ userSignup: true })
            // }
            if ((user === null || user === void 0 ? void 0 : user.mobileNo) !== params.mobileNo) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            // if (config.SERVER.ENVIRONMENT === "development" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }
            if (user.otp !== params.otp) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            const userData = await userDao_1.userDao.updateUser({ isMobileVerified: true }, params.userData);
            if (params.userData.status === config.CONSTANT.STATUS.ACTIVE) {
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
            params.isProfileCompleted = true;
            await userDao_1.userDao.updateUserDetails({
                firstName: params.firstName,
                lastName: params.lastName,
                address: params.address,
                isPushNotification: !!params.pushNotificationKey,
                pushNotificationKey: params.pushNotificationKey,
                status: config.CONSTANT.STATUS.ACTIVE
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
            console.log(user);
            if (user.status === config.CONSTANT.STATUS.PENDING || user.status === config.CONSTANT.STATUS.DELETED) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
            }
            // Check the hash either way - time based attacks
            const hash = (user === null || user === void 0 ? void 0 : user.hash) ? user.hash : '';
            console.log("hash", hash);
            if (await (0, utils_1.verifyHash)(params.password, hash)) {
                const token = tokenManger.generateUserToken({
                    type: config.CONSTANT.TOKEN_TYPE.USER_LOGIN,
                    object: {
                        _id: user._id,
                        accountLevel: userModel_1.UserType.student,
                        platform: params.platform
                    }
                });
                params.userId = user._id;
                await loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": user._id });
                loginHistory_1.loginHistoryDao.createUserLoginHistory(params);
                return userConstant.MESSAGES.SUCCESS.LOGIN({
                    token,
                    status: user.status === config.CONSTANT.STATUS.ACTIVE
                });
            }
            else {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
            }
        }
        catch (error) {
            // return Promise.reject(error)
            // There are 2 promises that may go wrong, finding the user(account doesn't exist) or verifying the hash(corrupted data)
            // I find it reasonable to return invalid credentials on these cases.
            return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS);
        }
    }
    isStudentSetup(params) {
        console.log(params.userData.status);
        console.log(config.CONSTANT.STATUS.ACTIVE);
        console.log(params.userData.status === config.CONSTANT.STATUS.ACTIVE);
        return userConstant.MESSAGES.SUCCESS.RESPONSE(params.userData.status === config.CONSTANT.STATUS.ACTIVE);
    }
    async studentSetup(params) {
        try {
            const otp = await appUtils.getRandomOtp();
            // if (config.SERVER.ENVIRONMENT !== "development") {
            SmsManager_1.smsManager.sendOtpMessage(params.countryCode, params.mobileNo, otp);
            // }
            await userDao_1.userDao.updateUserDetails({
                firstName: params.firstName,
                lastName: params.lastName,
                otpCreated: new Date(),
                otp: otp,
                countryCode: params.countryCode,
                mobileNo: params.mobileNo,
                zipcode: params.zipcode
            }, params.userData);
            return userConstant.MESSAGES.SUCCESS.UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async studentSetupOtp(params) {
        try {
            const user = await userDao_1.userDao.findUserById(params.userData);
            // if (config.SERVER.ENVIRONMENT === "development" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }
            if (user.otp !== params.otp) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }
            await userDao_1.userDao.updateUser({
                isMobileVerified: true,
                mobileNo: params.mobileNo,
                countryCode: params.countryCode,
                fullMobileNo: params.countryCode + params.mobileNo
            }, params.userData);
            return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async studentSetupFinish(params) {
        try {
            if (!params.userData.isMobileVerified) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
            }
            params.isProfileCompleted = true;
            await userDao_1.userDao.updateUserDetails({
                aboutYourSelf: params.about,
                status: config.CONSTANT.STATUS.ACTIVE
            }, params.userData);
            return userConstant.MESSAGES.SUCCESS.UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async userData(params) {
        try {
            if (!params.userId) {
                params.userId = params.userData._id;
            }
            return await userDao_1.userDao.userDetails(params);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async updateUserProfile(params) {
        try {
            if (!params.userId) {
                params.userId = params.userData._id;
            }
            params.isProfileCompleted = true;
            const userDetails = await userDao_1.userDao.updateProfileDetails(params);
            const loginResponse = await appUtils.userLoginResponse(userDetails);
            return config.MESSAGES.SUCCESS.RESPONSE(loginResponse);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getProfilePic(params) {
        try {
            return {
                data: params.userData.profilePicture
            };
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async saveProfilePic(params) {
        try {
            await userDao_1.userDao.updateUserDetails({
                profilePicture: params.profilePicURL
            }, params.userData);
            return userConstant.MESSAGES.SUCCESS.PROFILE({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async addPushKey(params) {
        try {
            await loginHistory_1.loginHistoryDao.updateDeviceToken({ userId: params.userData._id, deviceToken: params.pushKey });
            await userDao_1.userDao.updateUser({ isPushNotification: true, pushNotificationKey: params.pushKey }, params.userData);
            return userConstant.MESSAGES.SUCCESS.UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async closeAccount(params) {
        try {
            await userDao_1.userDao.updateUser({ status: config.CONSTANT.STATUS.DELETED }, params.userData);
            return userConstant.MESSAGES.SUCCESS.ACCOUNT_CLOSED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async requestForResetPassword(params) {
        try {
            const userDetails = await userDao_1.userDao.getUserByEmail(params);
            if (!userDetails || !(userDetails === null || userDetails === void 0 ? void 0 : userDetails.email)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            const otp = await appUtils.getRandomOtp();
            const response = await MailManager_1.mailManager.sendEmailForChangePassword({ email: userDetails.email, otp });
            console.log("email response for OTP =>", response);
            params = {
                userId: userDetails === null || userDetails === void 0 ? void 0 : userDetails._id
            };
            console.log("user updation params =>", params);
            const updatedUser = await userDao_1.userDao.modifyUser(Object.assign(Object.assign({}, params), { otp }));
            console.log("updated user details =>", updatedUser);
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_SENT;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async verifyResetPasswordOTP(params) {
        try {
            const userDetails = await userDao_1.userDao.getUserByEmail(params);
            if (!userDetails || !(userDetails === null || userDetails === void 0 ? void 0 : userDetails.email)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            if ((params === null || params === void 0 ? void 0 : params.otp) !== (userDetails === null || userDetails === void 0 ? void 0 : userDetails.otp)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.INVALID_OTP);
            }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.CHANGE_PASSWORD,
                object: {
                    _id: userDetails === null || userDetails === void 0 ? void 0 : userDetails._id,
                    accountLevel: config.CONSTANT.USER_TYPES.student,
                    platform: params.platform,
                    otp: userDetails === null || userDetails === void 0 ? void 0 : userDetails.otp
                },
                salt: config.SERVER.JWT_CERT_KEY
            });
            console.log("generated jwt =>", jwt);
            return config.MESSAGES.SUCCESS.RESPONSE({ jwt });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async resetPasswordByOTPEmail(token, params) {
        try {
            let jwtPayload = await (0, tokenManager_1.decodeToken)({ accessToken: token });
            console.log("jwt payload =>", jwtPayload);
            if (!jwtPayload) {
                return Promise.reject(MESSAGE_CONSTANTS.MESSAGES.ERROR.INVALID_TOKEN);
            }
            let tokenData = await (0, tokenManager_1.verifyToken)({ accessToken: token }, config.CONSTANT.ACCOUNT_LEVEL.USER);
            if (!tokenData || !(tokenData === null || tokenData === void 0 ? void 0 : tokenData.userId)) {
                return Promise.reject(MESSAGE_CONSTANTS.MESSAGES.ERROR.INVALID_TOKEN);
            }
            console.log("token data =>", tokenData);
            const userDetails = await userDao_1.userDao.findUserById({ _id: tokenData === null || tokenData === void 0 ? void 0 : tokenData.userId });
            console.log("user details =>", userDetails);
            if (!userDetails || !(userDetails === null || userDetails === void 0 ? void 0 : userDetails.email)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            if ((params === null || params === void 0 ? void 0 : params.otp) !== (userDetails === null || userDetails === void 0 ? void 0 : userDetails.otp)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.INVALID_OTP);
            }
            if (!(params === null || params === void 0 ? void 0 : params.password)) {
                return Promise.reject(userConstant_1.MESSAGES.ERROR.PASSWORD_IS_REQUIRED);
            }
            params.hash = await appUtils.encryptHashPassword(params.password);
            console.log("params by hashing password =>", params);
            params = {
                hash: params === null || params === void 0 ? void 0 : params.hash,
                userId: userDetails === null || userDetails === void 0 ? void 0 : userDetails._id,
                otp: null
            };
            console.log("params to be updated =>", params);
            const userUpdate = await userDao_1.userDao.modifyUser(Object.assign({}, params));
            console.log("updated user details =>", userUpdate);
            return userConstant.MESSAGES.SUCCESS.CHANGE_PASSWORD;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.UserController = UserController;
exports.userController = new UserController();
//# sourceMappingURL=userController.js.map