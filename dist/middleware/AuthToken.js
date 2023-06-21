"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = exports.AuthToken = void 0;
const message_constant_1 = require("../config/message.constant");
const tokenManager = require("../utils/tokenManager");
const customException_1 = require("../config/customException");
const _ = require("lodash");
const response_1 = require("../utils/response");
const adminUserDao_1 = require("../modules/v1/adminUser/adminUserDao");
const appUtils = require("../utils/appUtils");
const config_1 = require("../config");
const loginHistory_1 = require("../modules/v1/loginHistory");
const RedisClient_1 = require("../lib/redis/RedisClient");
const user_1 = require("../modules/v1/user");
let customException = new customException_1.CustomException();
class AuthToken {
    constructor() {
    }
    async adminAuth(req, res, next) {
        try {
            const rowtoken = req.headers["authorization"] || req.headers["x-access-token"];
            if (!rowtoken) {
                return (0, response_1.sendResp)(res, {
                    message: message_constant_1.MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED
                });
            }
            const accessToken = rowtoken
                .toString()
                .replace("Bearer", " ")
                .trim();
            if (!accessToken) {
                return (0, response_1.sendResp)(res, { message: message_constant_1.MESSAGES.ERROR.INVALID_SESSION_TOKEN });
            }
            let jwtPayload = await tokenManager.decodeToken({ accessToken });
            let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, config_1.CONSTANT.ACCOUNT_LEVEL.USER);
            let userData = await adminUserDao_1.adminUserDao.getAdminById({ "userId": tokenData.userId });
            if (!userData) {
                throw customException.userNotFoundException();
            }
            else {
                delete userData._id, delete userData.createdAt;
                if (userData.status === config_1.CONSTANT.STATUS.BLOCKED) {
                    throw customException.blockedException();
                }
                else if (userData.status === config_1.CONSTANT.STATUS.DELETED) {
                    throw customException.deletedException();
                }
                else {
                    let step3 = await loginHistory_1.loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "salt": jwtPayload.payload.salt });
                    if (!step3) {
                        throw customException.sessionExpiredException();
                    }
                    else {
                        userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                        tokenData["userData"] = await appUtils.userLoginResponse(userData);
                        req.body.userData = userData;
                    }
                }
            }
            next();
        }
        catch (err) {
            return (0, response_1.handleError)(res, err);
        }
    }
    async UserAuth(req, res, next) {
        try {
            const rowtoken = req.headers["authorization"] || req.headers["x-access-token"];
            if (!rowtoken) {
                return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED);
            }
            const accessToken = rowtoken
                .toString()
                .replace("Bearer", " ")
                .trim();
            if (!accessToken) {
                return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.INVALID_SESSION_TOKEN);
            }
            let jwtPayload = await tokenManager.decodeToken({ accessToken });
            let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, config_1.CONSTANT.ACCOUNT_LEVEL.USER);
            // let isValid = await this.apiKeyFunction(request.headers.api_key);
            // if (!isValid) {
            //     return ({ isValid: false, credentials: { accessToken: accessToken, tokenData: {} } });
            //     // throw customException.unauthorizedAccessException();
            // } else {
            // let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, CONSTANT.ACCOUNT_LEVEL.USER);
            // console.log("DDF");
            if (config_1.SERVER.IS_REDIS_ENABLE) {
                let step1 = await RedisClient_1.redisClient.getValue(accessToken);
                if (!step1) {
                    if (config_1.SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        let step2 = loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": tokenData.userId });
                    }
                    else {
                        let step2 = loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId });
                    }
                    throw customException.sessionExpiredException();
                }
                else {
                    if (config_1.SERVER.IN_ACTIVITY_SESSION) {
                        RedisClient_1.redisClient.setExp(accessToken, config_1.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, step1);
                    }
                }
            }
            let userData = await user_1.userDao.findUserById({ "userId": tokenData.userId });
            if (!userData) {
                throw customException.userNotFoundException();
            }
            else {
                delete userData._id, delete userData.createdAt;
                if (userData.status === config_1.CONSTANT.STATUS.BLOCKED) {
                    throw customException.blockedException();
                }
                else if (userData.status === config_1.CONSTANT.STATUS.DELETED) {
                    throw customException.deletedException();
                }
                else {
                    let step3 = await loginHistory_1.loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId, "salt": jwtPayload.payload.salt });
                    if (!step3) {
                        throw customException.sessionExpiredException();
                    }
                    else {
                        userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                        tokenData["userData"] = await appUtils.userLoginResponse(userData);
                        req.body.userData = userData;
                        req.body.accessToken = accessToken;
                    }
                }
            }
            next();
        }
        catch (error) {
            return (0, response_1.handleError)(res, error);
        }
    }
    async BasicAuth(req, res, next) {
        try {
            const rawToken = req.headers["authorization"] || req.headers["x-access-token"];
            if (!rawToken) {
                return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED);
            }
            const accessToken = rawToken
                .toString()
                .replace("Basic", " ")
                .trim();
            if (!accessToken) {
                return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.INVALID_SESSION_TOKEN);
            }
            const [username, password] = atob(accessToken).split(":");
            if (!username || !password || username !== config_1.SERVER.BASIC_AUTH.NAME || password !== config_1.SERVER.BASIC_AUTH.PASS) {
                throw customException.invalidTokenException();
            }
            next();
        }
        catch (error) {
            return (0, response_1.handleError)(res, error);
        }
    }
    async socketVerify(params) {
        try {
            if (!params.token) {
                return message_constant_1.MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED;
            }
            const accessToken = params.token
                .toString()
                .replace("Bearer", " ")
                .trim();
            if (!accessToken) {
                return message_constant_1.MESSAGES.ERROR.INVALID_SESSION_TOKEN;
            }
            let jwtPayload = await tokenManager.decodeToken({ accessToken });
            let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, config_1.CONSTANT.ACCOUNT_LEVEL.USER);
            if (config_1.SERVER.IS_REDIS_ENABLE) {
                let step1 = await RedisClient_1.redisClient.getValue(accessToken);
                if (!step1) {
                    if (config_1.SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        let step2 = loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": tokenData.userId });
                    }
                    else {
                        let step2 = loginHistory_1.loginHistoryDao.removeDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId });
                    }
                    throw customException.sessionExpiredException();
                }
                else {
                    if (config_1.SERVER.IN_ACTIVITY_SESSION) {
                        RedisClient_1.redisClient.setExp(accessToken, config_1.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, step1);
                    }
                }
            }
            let userData = await user_1.userDao.findUserById({ "userId": tokenData.userId });
            if (!userData) {
                throw customException.userNotFoundException();
            }
            else {
                delete userData._id, delete userData.createdAt;
                if (userData.status === config_1.CONSTANT.STATUS.BLOCKED) {
                    throw customException.blockedException();
                }
                else if (userData.status === config_1.CONSTANT.STATUS.DELETED) {
                    throw customException.deletedException();
                }
                else {
                    let step3 = await loginHistory_1.loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId, "salt": jwtPayload.payload.salt });
                    if (!step3) {
                        throw customException.sessionExpiredException();
                    }
                    else {
                        userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                        tokenData["userData"] = await appUtils.userLoginResponse(userData);
                        // req.body.userData = userData;
                        // req.body.accessToken = accessToken;
                        return userData;
                    }
                }
            }
        }
        catch (error) {
            throw error;
        }
    }
    async apiKeyFunction(apiKey) {
        try {
            return (apiKey === config_1.SERVER.API_KEY) ? true : false;
        }
        catch (error) {
            throw error;
        }
    }
    ;
}
exports.AuthToken = AuthToken;
exports.auth = new AuthToken();
//# sourceMappingURL=AuthToken.js.map