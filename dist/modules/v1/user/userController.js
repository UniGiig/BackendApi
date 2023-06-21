"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = exports.UserController = void 0;
const userDao_1 = require("./userDao");
const config = require("../../../config");
const userConstant = require("./userConstant");
const message_constant_1 = require("../../../config/message.constant");
const appUtils = require("../../../utils/appUtils");
const LoginHistoryDao_1 = require("../loginHistory/LoginHistoryDao");
const tokenManager = require("../../../utils/tokenManager");
const _ = require("lodash");
const MailManager_1 = require("../../../lib/MailManager");
class UserController {
    async signup(params) {
        try {
            let step2;
            if (!params.email && (!params.countryCode || !params.mobileNo)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_OR_PHONE_REQUIRED);
            }
            else {
                let step1 = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
                if (step1) {
                    console.log(step1);
                    if (step1.isMobileVerified && step1.mobileNo === params.mobileNo) {
                        return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_ALREADY_EXIST);
                    }
                    else if (!step1.isMobileVerified) {
                        step2 = await userDao_1.userDao.updateSignup(params, step1._id);
                        step2._id = step1._id;
                    }
                    else {
                        return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_ALREADY_EXIST);
                    }
                }
                else {
                    step2 = await userDao_1.userDao.signup(params);
                }
                // Generate Random Otp
                const otp = await appUtils.getRandomOtp();
                const actionId = appUtils.genRandomString(8);
                const actionType = config.CONSTANT.OTP_ACTION.VERIFY_MOBILE;
                // Add Otp to db
                userDao_1.userDao.addOtp({ otp, "userId": step2._id, actionId, actionType });
                // Send Text Message for verify number
                let salt = await appUtils.CryptDataMD5(step2._id + "." + new Date().getTime() + "." + params.deviceId);
                const result = {
                    "userId": step2._id,
                    "name": step2.name,
                    "countryCode": step2.countryCode,
                    "mobileNo": step2.mobileNo,
                    "email": step2.email,
                    "salt": salt,
                    "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
                };
                //sendSignUpOtpMessage(params.countryCode, params.mobileNo, otp, params.name);
                const userObject = appUtils.buildToken(result);
                const accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.VERIFY_EMAIL, "object": userObject, "salt": salt });
                if (config.SERVER.IS_REDIS_ENABLE) {
                    // if (!config.SERVER.IN_ACTIVITY_SESSION)
                    //     redisClient.storeValue(accessToken, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
                    // else {
                    //     redisClient.setExp(accessToken, config.SERVER.VERIFY_TOKEN_EXPIRATION_TIME / 1000, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
                    // }
                    // let jobPayload = {
                    // 	jobName: config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE,
                    // 	time: Date.now() + config.SERVER.VERIFY_TOKEN_EXPIRATION_TIME,
                    // 	params: { "userId": step2._id, "deviceId": params.deviceId, "eventAlertTime": Date.now() + config.SERVER.VERIFY_TOKEN_EXPIRATION_TIME }
                    // };
                    // // step8 = KueManager.init(jobPayload);
                    // BullManager.init(jobPayload);
                    // step6 = RedisClient.createJobs(jobPayload);
                }
                if (params.email) {
                    // send welcome mail
                    MailManager_1.mailManager.sendWelcomeEmail({ "email": params.email, "name": step2.name, "otp": otp, "verifyToken": accessToken });
                }
                return userConstant.MESSAGES.SUCCESS.SIGNUP({});
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function login
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.storeList() function saves value in redis.
     */
    async login(params) {
        try {
            if (!params.email && (!params.countryCode || !params.mobileNo)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_OR_PHONE_REQUIRED);
            }
            else if (params.email && !params.password) {
                return Promise.reject(userConstant.MESSAGES.ERROR.PASSWORD_IS_REQUIRED);
            }
            else {
                let result;
                let step1 = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
                if (!step1) {
                    if (params.email) {
                        return Promise.reject(message_constant_1.MESSAGES.ERROR.EMAIL_NOT_REGISTERED);
                    }
                    else {
                        const userDetails = await userDao_1.userDao.signup(params);
                        const otp = await appUtils.getRandomOtp();
                        const actionId = appUtils.genRandomString(8);
                        // Add Otp to db
                        userDao_1.userDao.addOtp({ "otp": otp, "userId": userDetails._id, actionId, actionType: config.CONSTANT.OTP_ACTION.LOGIN });
                        return userConstant.MESSAGES.SUCCESS.LOGIN_OTP_SENT({});
                    }
                }
                else {
                    if (step1.status === config.CONSTANT.STATUS.INACTIVE) {
                        return Promise.reject(message_constant_1.MESSAGES.ERROR.BLOCKED);
                    }
                    else {
                        let salt, accessToken;
                        if (!step1.hash && !step1.mobileNo) {
                            return Promise.reject(message_constant_1.MESSAGES.ERROR.INCORRECT_PASSWORD);
                        }
                        else if (step1.hash && params.email) {
                            params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                            if (step1.hash !== params.hash) {
                                return Promise.reject(message_constant_1.MESSAGES.ERROR.INCORRECT_PASSWORD);
                            }
                            else {
                                // if (step1.isMobileVerified === false) {
                                //     // Generate Random Otp
                                //     const otp = await appUtils.getRandomOtp();
                                //     const actionType = config.CONSTANT.OTP_ACTION.VERIFY_MOBILE;
                                //     const actionId = appUtils.genRandomString(8);
                                //     // Add Otp to db
                                //     userDao.addOtp({ "otp": otp, "userId": step1._id, actionType, actionId });
                                //     // Send Text Message for verify number
                                //     //sendSignUpOtpMessage(params.countryCode, params.mobileNo, otp, step1.name);
                                //     return Promise.reject(MESSAGES.ERROR.OTP_NOT_VERIFIED({}));
                                // }
                                salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                                result = {
                                    "userId": step1._id,
                                    "name": step1.name,
                                    "email": step1.email,
                                    "profilePicture": step1.profilePicture || "",
                                    "countryCode": step1.countryCode,
                                    "mobileNo": step1.mobileNo,
                                    "salt": salt,
                                    "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
                                };
                                let tokenData = _.extend(params, result);
                                let userObject = appUtils.buildToken(tokenData);
                                accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.USER_LOGIN, "object": userObject, "salt": salt });
                            }
                        }
                        else if (params.mobileNo) {
                            const otp = await appUtils.getRandomOtp();
                            const actionId = appUtils.genRandomString(8);
                            // Add Otp to db
                            userDao_1.userDao.addOtp({ "otp": otp, "userId": step1._id, actionId, actionType: config.CONSTANT.OTP_ACTION.LOGIN });
                            return userConstant.MESSAGES.SUCCESS.LOGIN_OTP_SENT({});
                        }
                        let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
                        let step3;
                        if (config.SERVER.IS_SINGLE_DEVICE_LOGIN) {
                            await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step1._id });
                            step3 = await LoginHistoryDao_1.loginHistoryDao.findDeviceLastLogin({ "userId": step1._id });
                        }
                        else {
                            await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step1._id, "deviceId": params.deviceId });
                            step3 = await LoginHistoryDao_1.loginHistoryDao.findDeviceLastLogin({ "userId": step1._id, "deviceId": params.deviceId });
                        }
                        params = _.extend(params, { "salt": salt, "refreshToken": refreshToken, "lastLogin": step3, "userId": step1._id, platform: params.platform ? params.platform : 1 });
                        LoginHistoryDao_1.loginHistoryDao.createUserLoginHistory(params);
                        let step5, step6;
                        if (config.SERVER.IS_REDIS_ENABLE) {
                            // if (!config.SERVER.IN_ACTIVITY_SESSION)
                            //     step5 = redisClient.storeValue(accessToken, JSON.stringify({ "deviceId": params.deviceId, "refreshToken": refreshToken, "salt": salt, "userId": step1._id }));
                            // else
                            //     step5 = redisClient.setExp(accessToken, config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step1._id }));
                            // // let jobPayload = {
                            // 	jobName: config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE,
                            // 	time: Date.now() + config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME,
                            // 	params: { "userId": step1._id, "deviceId": params.deviceId, "eventAlertTime": Date.now() + config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME }
                            // };
                            // step6 = KueManager.init(jobPayload);
                            // step6 = BullManager.init(jobPayload);
                            // step6 = RedisClient.createJobs(jobPayload);
                        }
                        step1.addresses = step1.addresses.find((address) => {
                            return address.defaultAddress === true;
                        }) || {};
                        const profile = await appUtils.userLoginResponse(step1);
                        return userConstant.MESSAGES.SUCCESS.LOGIN({ "accessToken": accessToken, "refreshToken": refreshToken, "result": profile });
                    }
                }
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function loginWithOtp
     * @description this function is used to login with otp and mobile no.
     */
    async loginWithOtp(params) {
        try {
            let result;
            let step1 = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
            if (!step1) {
                return Promise.reject(message_constant_1.MESSAGES.ERROR.INVALID_MOBILE_NUMBER);
            }
            else {
                if (step1.status === config.CONSTANT.STATUS.INACTIVE) {
                    return Promise.reject(message_constant_1.MESSAGES.ERROR.BLOCKED);
                }
                else {
                    let salt, accessToken;
                    if (step1.otp !== params.otp && params.otp !== config.SERVER.DEFAULT_OTP) {
                        return Promise.reject(message_constant_1.MESSAGES.ERROR.INVALID_OTP);
                    }
                    salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                    result = {
                        "userId": step1._id,
                        "name": step1.name,
                        "email": step1.email,
                        "profilePicture": step1.profilePicture || "",
                        "countryCode": step1.countryCode,
                        "mobileNo": step1.mobileNo,
                        "salt": salt,
                        "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
                    };
                    let tokenData = _.extend(params, result);
                    let userObject = appUtils.buildToken(tokenData);
                    accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.USER_LOGIN, "object": userObject, "salt": salt });
                    let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
                    let step3;
                    if (config.SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step1._id });
                        step3 = await LoginHistoryDao_1.loginHistoryDao.findDeviceLastLogin({ "userId": step1._id });
                    }
                    else {
                        await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step1._id, "deviceId": params.deviceId });
                        step3 = await LoginHistoryDao_1.loginHistoryDao.findDeviceLastLogin({ "userId": step1._id, "deviceId": params.deviceId });
                    }
                    params = _.extend(params, { "salt": salt, "refreshToken": refreshToken, "lastLogin": step3 });
                    LoginHistoryDao_1.loginHistoryDao.createUserLoginHistory(params);
                    let step5, step6;
                    if (config.SERVER.IS_REDIS_ENABLE) {
                        // if (!config.SERVER.IN_ACTIVITY_SESSION)
                        //     step5 = redisClient.storeValue(accessToken, JSON.stringify({ "deviceId": params.deviceId, "refreshToken": refreshToken, "salt": salt, "userId": step1._id }));
                        // else
                        //     step5 = redisClient.setExp(accessToken, config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step1._id }));
                        // // let jobPayload = {
                        // 	jobName: config.CONSTANT.JOB_SCHEDULER_TYPE.AUTO_SESSION_EXPIRE,
                        // 	time: Date.now() + config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME,
                        // 	params: { "userId": step1._id, "deviceId": params.deviceId, "eventAlertTime": Date.now() + config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME }
                        // };
                        // step6 = KueManager.init(jobPayload);
                        // step6 = BullManager.init(jobPayload);
                        // step6 = RedisClient.createJobs(jobPayload);
                    }
                    step1.addresses = step1.addresses.find((address) => {
                        return address.defaultAddress === true;
                    }) || {};
                    const profile = await appUtils.userLoginResponse(step1);
                    return userConstant.MESSAGES.SUCCESS.LOGIN({ "accessToken": accessToken, "refreshToken": refreshToken, "result": profile });
                }
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function socialSignup
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.storeList() function saves value in redis.
     */
    async socialLogin(params) {
        try {
            if (!params.email && (!params.countryCode || !params.mobileNo)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_OR_PHONE_REQUIRED);
            }
            else {
                let step2 = await userDao_1.userDao.checkSocialId(params);
                // Merge
                let socialUser = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
                // if (socialUser && !params.agreeMerge) {
                // 	return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_OR_MOBILE_ALREADY_EXIST);
                // } else if (params.agreeMerge) {
                // 	step2 = socialUser;
                // 	await userDao.socialSignupUpdate(params);
                // }
                console.log("..........social sign up ............", params);
                if ((step2 && step2.status === config.CONSTANT.STATUS.INACTIVE) || (socialUser && socialUser.status === config.CONSTANT.STATUS.INACTIVE)) {
                    return Promise.reject(message_constant_1.MESSAGES.ERROR.BLOCKED);
                }
                if (socialUser) {
                    step2 = socialUser;
                    params.userId = step2._id;
                    await userDao_1.userDao.socialSignupUpdate(params);
                }
                if (!step2) {
                    step2 = await userDao_1.userDao.socialSignup(params);
                    // Generate Random Otp
                    const otp = await appUtils.getRandomOtp();
                    // Add Otp to db
                    userDao_1.userDao.addOtp({ "otp": otp, "userId": step2._id, actionType: params.actionType });
                    if (params.email) {
                        // send welcome mail
                        MailManager_1.mailManager.sendWelcomeEmail({ "email": params.email, "name": step2.name, "otp": otp });
                    }
                    //assignOfferToNewUser({ ...params, userId: step2._id});
                    return userConstant.MESSAGES.SUCCESS.LOGIN({});
                }
                let salt = await appUtils.CryptDataMD5(step2._id + "." + new Date().getTime() + "." + params.deviceId);
                const result = {
                    "userId": step2._id,
                    "name": step2.name,
                    "email": step2.email,
                    "countryCode": step2.countryCode,
                    "mobileNo": step2.mobileNo,
                    "salt": salt,
                    "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
                };
                let tokenData = _.extend(params, result);
                let userObject = appUtils.buildToken(tokenData); // build token data for generating access token
                let accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.USER_LOGIN, "object": userObject, "salt": salt });
                let arn = "";
                let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
                params = _.extend(params, { "arn": arn, "salt": salt, "refreshToken": refreshToken, "lastLogin": Date.now() });
                await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step2._id });
                let step3 = LoginHistoryDao_1.loginHistoryDao.createUserLoginHistory(params);
                let step4, step5;
                if (config.SERVER.IS_REDIS_ENABLE) {
                    // if (!config.SERVER.IN_ACTIVITY_SESSION)
                    //     step4 = redisClient.storeValue(accessToken, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
                    // else
                    //     step4 = redisClient.setExp(accessToken, config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
                }
                step2.addresses = step2.addresses.find((address) => {
                    return address.defaultAddress === true;
                }) || {};
                const profile = await appUtils.userLoginResponse(step2);
                return userConstant.MESSAGES.SUCCESS.LOGIN({ "accessToken": accessToken, "refreshToken": refreshToken, "result": profile });
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function forgotPassword
     */
    async forgotPassword(params) {
        try {
            if (!params.email && (!params.countryCode || !params.mobileNo)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_OR_PHONE_REQUIRED);
            }
            else {
                let step1 = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
                if (!step1) {
                    if (params.email) {
                        return Promise.reject(message_constant_1.MESSAGES.ERROR.EMAIL_NOT_REGISTERED);
                    }
                    else {
                        return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
                    }
                }
                else {
                    if (step1.isGoogleLogin || step1.isFacebookLogin) {
                        return Promise.reject(userConstant.MESSAGES.ERROR.CANNOT_CHANGE_PASSWORD);
                    }
                    else {
                        const otp = await appUtils.getRandomOtp();
                        const actionId = appUtils.genRandomString(8);
                        const actionType = config.CONSTANT.OTP_ACTION.FORGOT_PASSWORD;
                        const otpData = {
                            "otp": otp,
                            "userId": step1._id,
                            "isForgotPassword": true,
                            actionType,
                            actionId
                        };
                        // Add Otp to db
                        userDao_1.userDao.addOtp(otpData);
                        if (params.email) {
                            // smsManager.sendForgotPasswordOtp(params.countryCode, params.mobileNo, otp, step1.name);
                            return userConstant.MESSAGES.SUCCESS.FORGOT_PASSWORD_EMAIL({ actionId, actionType });
                        }
                        if (params.mobileNo) {
                            // smsManager.sendForgotPasswordOtp(params.countryCode, params.mobileNo, otp, step1.name);
                            return userConstant.MESSAGES.SUCCESS.FORGOT_PASSWORD_MOBILE_NO({ actionId, actionType });
                        }
                    }
                }
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function changeForgotPassword
     */
    async changeForgotPassword(params) {
        try {
            let step1 = await userDao_1.userDao.findUserById(params);
            if (!step1) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
            }
            else {
                if (step1.isGoogleLogin || step1.isFacebookLogin) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.CANNOT_CHANGE_PASSWORD);
                }
                else {
                    if (!step1.isForgotPassword) {
                        return Promise.reject(userConstant.MESSAGES.ERROR.NOT_REQUEST_CHANGE_PASSWORD);
                    }
                    params.userId = step1._id;
                    if (!step1.salt) {
                        step1.salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                    }
                    params.hash = appUtils.encryptHashPassword(params.password, step1.salt); // generate hash
                    userDao_1.userDao.changeForgotPassword(params);
                    // userDao.emptyForgotToken({ "userId": step1._id });
                    return userConstant.MESSAGES.SUCCESS.CHANGE_FORGOT_PASSWORD;
                }
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function chechSocialUser
     */
    async checkSocialUser(params) {
        try {
            let step2 = await userDao_1.userDao.checkSocialId(params);
            if (!step2) {
                return Promise.reject(message_constant_1.MESSAGES.ERROR.USER_NOT_REGISTERED_SOCIAL);
            }
            if (step2.isMobileVerified === false) {
                return Promise.reject(message_constant_1.MESSAGES.ERROR.USER_NOT_FOUND);
            }
            if (step2.status === config.CONSTANT.STATUS.INACTIVE) {
                return Promise.reject(message_constant_1.MESSAGES.ERROR.BLOCKED);
            }
            let salt = await appUtils.CryptDataMD5(step2._id + "." + new Date().getTime() + "." + params.deviceId);
            const result = {
                "userId": step2._id,
                "name": step2.name,
                "email": step2.email,
                "countryCode": step2.countryCode,
                "mobileNo": step2.mobileNo,
                "salt": salt,
                "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
            };
            let tokenData = _.extend(params, result);
            let userObject = appUtils.buildToken(tokenData); // build token data for generating access token
            let accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.USER_LOGIN, "object": userObject, "salt": salt });
            let arn = "";
            let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
            params = _.extend(params, { "arn": arn, "salt": salt, "refreshToken": refreshToken, "lastLogin": Date.now() });
            await LoginHistoryDao_1.loginHistoryDao.removeDeviceById({ "userId": step2._id });
            let step3 = LoginHistoryDao_1.loginHistoryDao.createUserLoginHistory(params);
            let step4, step5;
            if (config.SERVER.IS_REDIS_ENABLE) {
                // if (!config.SERVER.IN_ACTIVITY_SESSION)
                //     step4 = redisClient.storeValue(accessToken, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
                // else
                //     step4 = redisClient.setExp(accessToken, config.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, JSON.stringify({ "deviceId": params.deviceId, "salt": salt, "userId": step2._id }));
            }
            step2.addresses = step2.addresses.find((address) => {
                return address.defaultAddress === true;
            }) || {};
            const profile = await appUtils.userLoginResponse(step2);
            return userConstant.MESSAGES.SUCCESS.LOGIN({ "accessToken": accessToken, "refreshToken": refreshToken, "result": profile });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async getUserDetails(params) {
        try {
            let step2 = await userDao_1.userDao.userDetails({ userId: params.userId });
            return userConstant.MESSAGES.SUCCESS.RESPONSE(step2);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function refreshToken
     */
    async refreshToken(params, tokenData) {
        try {
            if (!params.refreshToken) {
                return Promise.reject(userConstant.MESSAGES.ERROR.REFRESH_TOKEN_REQUIRED);
            }
            else {
                let step1 = await LoginHistoryDao_1.loginHistoryDao.findDeviceById(tokenData);
                if (step1.refreshToken !== params.refreshToken) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_REFRESH_TOKEN);
                }
                else {
                    let accessToken = {}; //tokenManager.refreshToken({ "object": tokenData, "salt": step1 ? step1.salt : config.SERVER.JWT_CERT_KEY }, config.CONSTANT.ACCOUNT_LEVEL.USER);
                    let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
                    let step2 = LoginHistoryDao_1.loginHistoryDao.updateRefreshToken({
                        "deviceId": tokenData.deviceId,
                        "userId": tokenData.userId,
                        "refreshToken": refreshToken
                    });
                    let step3 = {}; //await promise.join(accessToken, step2);
                    return message_constant_1.MESSAGES.SUCCESS.REFRESH_TOKEN({ "accessToken": step3[0], "refreshToken": refreshToken });
                }
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function logout
     */
    async logout(params, tokenData) {
        try {
            LoginHistoryDao_1.loginHistoryDao.removeDeviceById(tokenData);
            if (config.SERVER.IS_REDIS_ENABLE) {
                //redisClient.deleteKey(params.accessToken);
            }
            return userConstant.MESSAGES.SUCCESS.LOGOUT;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function userList
     */
    async userList(params, tokenData) {
        try {
            let step1 = await userDao_1.userDao.userList(params);
            return userConstant.MESSAGES.SUCCESS.USER_LIST({ "userList": step1.data, "totalRecord": step1.total });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function _blockUser
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.storeSet() function saves value in redis.
     */
    async _blockUser(params, tokenData) {
        try {
            let step1 = await userDao_1.userDao.blockUnblock(params);
            return userConstant.MESSAGES.SUCCESS.BLOCK_USER;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function _unblockUser
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.removeFromSet() function removes value in redis.
     */
    async _unblockUser(params, tokenData) {
        try {
            let step1 = await userDao_1.userDao.blockUnblock(params);
            return userConstant.MESSAGES.SUCCESS.UNBLOCK_USER;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function blockUnblock
     */
    async blockUnblock(params, tokenData) {
        try {
            console.log("DDD", params);
            switch (params.status) {
                case config.CONSTANT.STATUS.INACTIVE:
                    return this._blockUser(params, tokenData);
                case config.CONSTANT.STATUS.ACTIVE:
                    return this._unblockUser(params, tokenData);
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function _multiBlockUser
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.storeSet() function saves value in redis.
     */
    async _multiBlockUser(params, tokenData) {
        try {
            let userIds = params.userIds;
            // block users one by one
            await userIds.forEach(async (userId) => {
                params.userId = userId;
                let step1 = await userDao_1.userDao.multiBlockUnblock(params);
                //let step2 = await logDao.updateUser(step1, tokenData, config.CONSTANT.LOG_HISTORY_TYPE.BLOCK_USER);
            });
            // store blocked_set as a key and userId as a value (redis SET)
            if (config.SERVER.IS_REDIS_ENABLE) {
                //let step3 = await redisClient.storeSet("blocked_set", params.userIds);
            }
            return userConstant.MESSAGES.SUCCESS.MULTI_BLOCK_USER;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function _multiUnblockUser
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.removeFromSet() function removes value in redis.
     */
    async _multiUnblockUser(params, tokenData) {
        try {
            let userIds = params.userIds;
            // un-block users one by one
            await userIds.forEach(async (userId) => {
                params.userId = userId;
                let step1 = await userDao_1.userDao.multiBlockUnblock(params);
                //let step2 = await logDao.updateUser(step1, tokenData, config.CONSTANT.LOG_HISTORY_TYPE.UNBLOCK_USER);
            });
            // remove userId from blocked_set (redis SET)
            if (config.SERVER.IS_REDIS_ENABLE) {
                //let step3 = await redisClient.removeFromSet("blocked_set", params.userIds);
            }
            return userConstant.MESSAGES.SUCCESS.MULTI_UNBLOCK_USER;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function multiBlockUnblock
     */
    async multiBlockUnblock(params, tokenData) {
        try {
            switch (params.status) {
                case config.CONSTANT.STATUS.BLOCKED:
                //return _multiBlockUser(params, tokenData);
                case config.CONSTANT.STATUS.UN_BLOCKED:
                //return _multiUnblockUser(params, tokenData);
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function deleteUser
     * @description if IS_REDIS_ENABLE set to true,
     * than redisClient.storeSet() function saves value in redis.
     */
    async deleteUser(params, tokenData) {
        try {
            let step1 = userDao_1.userDao.deleteUser(params);
            // store deleted_set as a key and userId as a value (redis SET)
            let step2;
            if (config.SERVER.IS_REDIS_ENABLE) {
                //step2 = redisClient.storeSet("deleted_set", [params.userId]);
            }
            // let step3 = contactDao.deleteContactOnRemoveAccount(params); // update contacts & to change isAppUser=false when the account is removed
            // let step4 = loginHistoryDao.removeDeviceById({ "userId": params.userId });
            // let step5 = await promise.join(step1, step2, step3, step4);
            // let step6 = await logDao.deleteUser(step5[0], tokenData);
            return userConstant.MESSAGES.SUCCESS.DELETE_USER;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function userDetails
     */
    async userDetails(params, tokenData) {
        try {
            let step1 = await userDao_1.userDao.findUserById(params);
            return userConstant.MESSAGES.SUCCESS.USER_DETAILS(step1);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function profile
     * @description this fucntion is used for getting the user profile details
     */
    async profile(tokenData) {
        try {
            delete tokenData.deviceId;
            delete tokenData.deviceToken;
            delete tokenData.platform;
            delete tokenData.accountLevel;
            tokenData.addresses = tokenData.addresses.find((address) => {
                return address.defaultAddress === true;
            }) || {};
            const profile = await appUtils.userLoginResponse(tokenData);
            return userConstant.MESSAGES.SUCCESS.PROFILE(profile);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function updateProfile
     * @description this fucntion is used for update profile details
     */
    async updateProfile(params, query) {
        try {
            let profile;
            if (query.email && query.email !== "") {
                let profile = await userDao_1.userDao.findUserEmail({ email: query.email, userId: params.userId });
                if (profile) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_ALREADY_EXIST);
                }
            }
            profile = await userDao_1.userDao.findUserById({ userId: params.userId });
            if (profile.isEmailVerified === true) {
                if (profile.email !== query.email) {
                    query.mailVerified = false;
                }
                else {
                    query.mailVerified = true;
                }
            }
            else {
                query.mailVerified = false;
            }
            userDao_1.userDao.updateProfile(Object.assign({ userId: params.userId }, query));
            profile.email = query.email;
            profile.name = query.name;
            profile.profilePicture = query.profilePicture;
            profile.isEmailVerified = query.mailVerified;
            profile.addresses = profile.addresses.find((address) => {
                return address.defaultAddress === true;
            }) || {};
            const profileDetails = await appUtils.userLoginResponse(profile);
            return userConstant.MESSAGES.SUCCESS.RESPONSE(profileDetails);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Resend Otp
     */
    async resendOtp(params) {
        try {
            const user = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
            if (!user) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
            }
            const otp = await appUtils.getRandomOtp();
            const otpData = { otp, userId: user._id, actionType: params.actionType, actionId: params.actionId };
            // Add Otp to db
            userDao_1.userDao.addOtp(otpData);
            // Send Text Message for verify number
            //reSendOtpMessage(params.countryCode, user.mobileNo, otp , user.name);
            return userConstant.MESSAGES.SUCCESS.OTP_SEND_SUCCESSFULLY({ userId: user._id, actionType: params.actionType, actionId: params.actionId });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Resend Otp
     */
    async sendOtp(params) {
        try {
            const otp = await appUtils.getRandomOtp();
            const user = await userDao_1.userDao.findUserById(params);
            const otpData = { otp, "userId": user._id, actionType: params.actionType };
            // Add Otp to db
            userDao_1.userDao.addOtp(otpData);
            // Send Text Message for verify number
            //reSendOtpMessage(params.countryCode, params.mobileNo, otp, user.name);
            return userConstant.MESSAGES.SUCCESS.OTP_SEND_SUCCESSFULLY({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function updateMobileNumber
     * @description update mobile number after verified
     */
    async updateMobileNumber(params) {
        try {
            const step2 = await userDao_1.userDao.findUserById(params);
            if (config.SERVER.ENVIRONMENT === "production") {
                if (step2.otp !== params.otp) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            else if (params.otp !== "1234") {
                if (step2.otp !== params.otp) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            userDao_1.userDao.updateVerifiedMobilenumber(params);
            // reSendOtpMessage(params.countryCode, params.mobileNo, otp);
            return userConstant.MESSAGES.SUCCESS.MOBILE_NUMBER_UPDATE({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Verify Otp
     */
    async verifyOtp(params) {
        try {
            if (!params.mobileNo && !params.email) {
                return userConstant.MESSAGES.ERROR.EMAIL_OR_PHONE_REQUIRED;
            }
            else {
                const step2 = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
                if (!step2) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
                }
                console.log("Otp", config.SERVER.ENVIRONMENT);
                if (config.SERVER.ENVIRONMENT === "production") {
                    console.log("Otp bypass", config.SERVER.ENVIRONMENT);
                    if (step2.otp !== params.otp) {
                        return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                    }
                }
                else if (params.otp !== config.SERVER.DEFAULT_OTP) {
                    if (step2.otp !== params.otp) {
                        return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                    }
                }
                const userDetails = await userDao_1.userDao.updateActionVerified({ userId: step2._id, actionId: params.actionId, actionType: params.actionType });
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({ actionType: params.actionType, actionId: params.actionId, userId: step2._id });
            }
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function verifyOtp
     */
    async commonVerifyOtp(params) {
        try {
            const user = await userDao_1.userDao.findUserByEmailOrMobileNo(params);
            if (!user) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED);
            }
            if (config.SERVER.ENVIRONMENT === "production") {
                if (user.otp !== params.otp) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            else if (params.otp !== "1234") {
                if (user.otp !== params.otp) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            }
            userDao_1.userDao.otpVerified({ userId: user._id, actionType: params.actionType });
            return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Add Address
     * @description Add address by user
     */
    async addAddress(params) {
        try {
            // params.longitude = params.coordinates.length > 0 ? params.coordinates[0] : 0;
            // params.latitude = params.coordinates.length > 1 ? params.coordinates[1] : 0;
            // if (params.defaultAddress === true) {
            //     await userDao.updateDefaultAddress(params);
            // }
            console.log("address", params);
            const address = await userDao_1.userDao.addAddress(params);
            return userConstant.MESSAGES.SUCCESS.ADDRESS_ADD(address.addresses[address.addresses.length - 1] || {});
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function list Address
     * @description get address list added by user
     */
    async listAddress(params) {
        try {
            const address = await userDao_1.userDao.getAddress(params);
            return message_constant_1.MESSAGES.SUCCESS.DEFAULT({ "address": address.addresses ? address.addresses : [] });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Delete Address
     * @description Delete address
     */
    async deleteAddress(params, userData) {
        try {
            await userDao_1.userDao.deleteAddress(params, userData);
            return userConstant.MESSAGES.SUCCESS.ADDRESS_DELETED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function Update Address
     * @description Update address
     * @author App Contrivance
     */
    async updateAddress(params) {
        try {
            // if (params.defaultAddress === true) {
            //     await userDao.updateDefaultAddress(params);
            // }
            await userDao_1.userDao.updateAddress(params);
            return userConstant.MESSAGES.SUCCESS.ADDRESS_UPDATED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async verifyEmail(params) {
        try {
            const user = await tokenManager.decodeToken({ "accessToken": params.token });
            const token = await tokenManager.verifyToken({ "accessToken": params.token, salt: user.payload.salt }, config.CONSTANT.ACCOUNT_LEVEL.USER);
            const status = await userDao_1.userDao.findUserById({ userId: token.userId });
            if (!status) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_ALREADY_VERIFIED);
            }
            if (status.isEmailVerified) {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_ALREADY_VERIFIED);
            }
            userDao_1.userDao.updateVerifyEmail(token.userId);
            return {
                "year": new Date().getFullYear(),
                "userName": status.name,
                "supportMail": config.SERVER.SUPPORT_MAIL,
                "projectName": config.SERVER.APP_NAME
            };
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function changePassword
     * @description this function is used for change user password
     */
    async changePassword(params, tokenData) {
        try {
            const step1 = await userDao_1.userDao.findUserById(tokenData);
            if (!step1.salt) {
                step1.salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                userDao_1.userDao.changePassword(params, tokenData);
            }
            else {
                const oldHash = appUtils.encryptHashPassword(params.oldPassword, step1.salt);
                if (oldHash !== step1.hash) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OLD_PASSWORD);
                }
                else {
                    if (!step1.salt) {
                        step1.salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                    }
                    params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                    userDao_1.userDao.changePassword(params, tokenData);
                }
            }
            return userConstant.MESSAGES.SUCCESS.CHANGE_FORGOT_PASSWORD;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function setting
     * @description this function is used for change user setting
     */
    async setting(params, tokenData) {
        try {
            await userDao_1.userDao.updateSetting(params, tokenData);
            return userConstant.MESSAGES.SUCCESS.SETTING_UPDATED({ "isPushNotification": params.isPushNotification });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function setting
     * @description this function is used for resend verification mail
     */
    async resendEmail(params) {
        try {
            if (!params.email || params.email === "") {
                return Promise.reject(userConstant.MESSAGES.ERROR.EMAIL_IS_REQUIRED);
            }
            if (params.isEmailVerified) {
                return userConstant.MESSAGES.SUCCESS.EMAIL_ALREADY_VERIFIED({ isEmailVerified: true });
            }
            let salt = await appUtils.CryptDataMD5(params.userId + "." + new Date().getTime() + "." + params.deviceId);
            const result = {
                "userId": params.userId,
                "name": params.name,
                "countryCode": params.countryCode,
                "mobileNo": params.mobileNo,
                "email": params.email,
                "salt": salt,
                "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.USER
            };
            const userObject = appUtils.buildToken(result);
            const accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.VERIFY_EMAIL, "object": userObject, "salt": salt });
            if (params.email) {
                // send welcome mail
                MailManager_1.mailManager.sendWelcomeEmail({ "email": params.email, "name": params.name, "otp": "", "verifyToken": accessToken });
            }
            return userConstant.MESSAGES.SUCCESS.RESEND_EMAIL_SUCCESSFULLY({ isEmailVerified: false });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async contactUs(params) {
        try {
            // mailManager.sendContactUsEmail(params);
            return userConstant.MESSAGES.SUCCESS.CONTACT_US;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    /**
     * @function updateDeviceToken
     * @description this function is used for update hawker device token
     * @param [hawkerId]
     */
    async updateDeviceToken(params) {
        try {
            await LoginHistoryDao_1.loginHistoryDao.updateDeviceToken(params);
            return message_constant_1.MESSAGES.SUCCESS.DEFAULT({});
        }
        catch (error) {
            throw error;
        }
    }
    ;
    async updateUserByAdmin(params) {
        try {
            if (params.password) {
                const step1 = await userDao_1.userDao.findUserById({ userId: params.Id });
                if (!step1.salt) {
                    step1.salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + ".");
                    params.salt = step1.salt;
                    params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                    userDao_1.userDao.changePassword(params, step1);
                }
                else {
                    if (!step1.salt) {
                        step1.salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime());
                    }
                    params.salt = step1.salt;
                    params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                    userDao_1.userDao.changePassword(params, step1);
                }
            }
            await userDao_1.userDao.updateUserDetails(params);
            return message_constant_1.MESSAGES.SUCCESS.DEFAULT({});
        }
        catch (error) {
            throw error;
        }
    }
    ;
}
exports.UserController = UserController;
exports.userController = new UserController();
//# sourceMappingURL=userController.js.map