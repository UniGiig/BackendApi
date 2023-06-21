import { adminUserDao } from "./adminUserDao";
import * as config from "../../../config/constant";
import * as adminUserConstant from "./adminUserConstant";
import { MESSAGES } from "./../../../config/message.constant";
import * as appUtils  from "../../../utils/appUtils";
import { loginHistoryDao } from "../loginHistory/LoginHistoryDao";
import * as tokenManager from "../../../utils/tokenManager";
import * as _ from "lodash";
import { SERVER } from "../../../config/environment";
import { mailManager } from "../../../lib/MailManager";
export class AdminUserController {
    async login (params) {
        try {
            let result;
            let step1 = await adminUserDao.getAdminByEmail(params);
            if (!step1) {
                return Promise.reject(adminUserConstant.MESSAGES.ERROR.EMAIL_NOT_EXIST);
            } else {
                if (step1.status === config.CONSTANT.STATUS.INACTIVE) {
                    return Promise.reject(MESSAGES.ERROR.BLOCKED);
                } else {
                    let salt, accessToken;
                    if (!step1.hash) {
                        return Promise.reject(MESSAGES.ERROR.INCORRECT_PASSWORD);
                    }
                    params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                    if (
                        // (SERVER.ENVIRONMENT !== "production") ?
                        //     (
                        //         params.password !== config.CONSTANT.DEFAULT_PASSWORD &&
                        //         step1.hash !== params.hash
                        //     ) :
                            step1.hash !== params.hash
                    ) {
                        return Promise.reject(MESSAGES.ERROR.INCORRECT_PASSWORD);
                    }
    
                    salt = await appUtils.CryptDataMD5(step1._id + "." + new Date().getTime() + "." + params.deviceId);
                    result = {
                        "userId": step1._id,
                        "name": step1.name,
                        "employeeId": step1.employeeId,
                        "countryCode": step1.countryCode,
                        "mobileNo": step1.mobileNo,
                        "salt": salt,
                        "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.ADMIN
                    };
    
                    let tokenData = _.extend(params, result);
                    let userObject = appUtils.buildToken(tokenData);
                    accessToken = await tokenManager.generateUserToken({ "type": config.CONSTANT.TOKEN_TYPE.USER_LOGIN, "object": userObject, "salt": salt });
    
                    let refreshToken = appUtils.encodeToBase64(appUtils.genRandomString(32));
                    let step3;
                    if (SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        let step2 = await loginHistoryDao.removeDeviceById({ "userId": step1._id });
                        step3 = await loginHistoryDao.findDeviceLastLogin({ "userId": step1._id });
                    } else {
                        let step2 = await loginHistoryDao.removeDeviceById({ "userId": step1._id, "deviceId": params.deviceId });
                        step3 = await loginHistoryDao.findDeviceLastLogin({ "userId": step1._id, "deviceId": params.deviceId });
                    }
                    params = _.extend(params, { "salt": salt, "refreshToken": refreshToken, "lastLogin": step3, platform: params.deviceType || 3 });
                    loginHistoryDao.createUserLoginHistory(params);
                            
                    const profile = await appUtils.userLoginResponse(step1);
                    profile.createdAt = appUtils.convertISODateToTimestamp(profile.createdAt);
                    
                    return adminUserConstant.MESSAGES.SUCCESS.LOGIN({ "accessToken": accessToken, "refreshToken": refreshToken, "adminData": profile });
                }
            }
        } catch (error) {
            return Promise.reject(error);
        }
    }


    async profile (params) {
        try {
             return adminUserConstant.MESSAGES.SUCCESS.PROFILE(params.userData);
        } catch (error) {
            return Promise.reject(error);
        }
    }
    
    async userList (params) {
        try {
             const users = await adminUserDao.userList(params);
             return adminUserConstant.MESSAGES.SUCCESS.RESPONSE(users);
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async logout (params) {
        try {
            loginHistoryDao.removeDeviceById(params.userData);
    
            // if (SERVER.IS_REDIS_ENABLE) {
            //     redisClient.deleteKey(params.accessToken);
            // }
    
            return adminUserConstant.MESSAGES.SUCCESS.LOGOUT;
        } catch (error) {
            return Promise.reject(error);
        }
    };

    async changePassword(params: any) {
        try {
            let step1 = await adminUserDao.findAdminById(params);
            let oldHash = appUtils.encryptHashPassword(params.oldPassword, step1.salt);
            if (oldHash !== step1.hash) {
                return Promise.reject(adminUserConstant.MESSAGES.ERROR.INVALID_OLD_PASSWORD);
            } else {
                params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
                let step2 = adminUserDao.changePassword(params);
            }
            return adminUserConstant.MESSAGES.SUCCESS.CHANGE_PASSWORD;
        } catch (error) {
            throw error;
        }
    };

    async forgotPassword (params) {
        try {
            let step1 = await adminUserDao.isEmailExists(params); // check is email exist if not then restrict to send forgot password mail
            if (!step1) {
                return Promise.reject(adminUserConstant.MESSAGES.ERROR.EMAIL_NOT_EXIST);
            } else {
                if (step1.status === config.CONSTANT.STATUS.BLOCKED) {
                    return Promise.reject(MESSAGES.ERROR.BLOCKED);
                } else {
                    let tokenData = _.extend(params, {
                        "userId": step1._id,
                        "name": step1.name,
                        "email": step1.email,
                        "accountLevel": config.CONSTANT.ACCOUNT_LEVEL.ADMIN,
                        "adminType": step1.adminType
                    });
                    let adminObject = appUtils.buildToken(tokenData);
                    let accessToken = await tokenManager.generateAdminToken({ "type": "FORGOT_PASSWORD", "object": adminObject });
                    await adminUserDao.addForgotToken({ "userId": step1._id, "forgotToken": accessToken }); // add forgot token
                    mailManager.forgotPasswordEmailToAdmin({ "email": params.email, "name": step1.name, "accessToken": accessToken }, SERVER.ADMIN_URL);
                    
                    return adminUserConstant.MESSAGES.SUCCESS.FORGOT_PASSWORD_EMAIL;
                }
            }
        } catch (error) {
            console.log("err", error);
            return Promise.reject(error);
        }
    }


    async changeForgotPassword(params: any) {
        try {
            let step1 = await adminUserDao.findAdminById(params);
            params.hash = appUtils.encryptHashPassword(params.password, step1.salt);
            let step2 = adminUserDao.changePassword(params);
            let step3 = adminUserDao.emptyForgotToken({ "userId": params.userData.userId });
            let step4 = await Promise.all([step2, step3]);
            return adminUserConstant.MESSAGES.SUCCESS.CHANGE_FORGOT_PASSWORD;
        } catch (error) {
            throw error;
        }
    };

    async verifyToken(params) {
        try {
            let step1 = await adminUserDao.findUserByToken(params);
            if (!step1) {
                return Promise.reject(MESSAGES.ERROR.INVALID_TOKEN);
            } else {
                let jwtPayload = await tokenManager.decodeToken({ "accessToken": params.token });
                let isExpire = appUtils.isTimeExpired(jwtPayload.payload.exp * 1000);
                if (isExpire) {
                    return Promise.reject(MESSAGES.ERROR.TOKEN_EXPIRED);
                } else {
                    return MESSAGES.SUCCESS.DEFAULT({});
                }
            }
        } catch (error) {
            throw error;
        }
    };

}
export const adminUserController = new AdminUserController();