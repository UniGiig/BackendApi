import { NextFunction, Request, Response } from "express";
import { MESSAGES } from "../config/message.constant";
import * as tokenManager from "../utils/tokenManager";
import { CustomException } from "../config/customException";
import * as _ from "lodash";
import { handleError, sendResp } from "../utils/response";
import { adminUserDao } from "../modules/v1/adminUser/adminUserDao";
import * as appUtils from "../utils/appUtils";
import { SERVER, CONSTANT } from "../config";
import { loginHistoryDao } from "../modules/v1/loginHistory";
import { redisClient } from '../lib/redis/RedisClient';
import { userDao } from '../modules/v1/user'
let customException = new CustomException();

export class AuthToken {
    constructor() {

    }

    async adminAuth(req: Request, res: Response, next: NextFunction) {
      try {
        const rowtoken = req.headers["authorization"] || req.headers["x-access-token"];
     
        if (!rowtoken) {
            return sendResp(res, {
            message: MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED
            });
        }

        const accessToken: any = rowtoken
                .toString()
                .replace("Bearer", " ")
                .trim();

                if (!accessToken) {
                return sendResp(res, { message: MESSAGES.ERROR.INVALID_SESSION_TOKEN });
                }

                let jwtPayload = await tokenManager.decodeToken({ accessToken });
                let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, CONSTANT.ACCOUNT_LEVEL.USER);
                
                let userData: any = await adminUserDao.getAdminById({ "userId": tokenData.userId });
                if (!userData) {
                    throw customException.userNotFoundException();
                } else {
                    delete userData._id, delete userData.createdAt;
                    if (userData.status === CONSTANT.STATUS.BLOCKED) {
                        throw customException.blockedException();
                    } else if (userData.status === CONSTANT.STATUS.DELETED) {
                        throw customException.deletedException();
                    } else {
                        let step3: any = await loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "salt": jwtPayload.payload.salt });
                        if (!step3) {
                            throw customException.sessionExpiredException();
                        } else {
                            userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                            tokenData["userData"] = await appUtils.userLoginResponse(userData);

                            req.body.userData = userData;
                        }
                    }
                }
      
      next();
    } catch (err) {
      return handleError(res, err);
    }

   }

    async UserAuth(req: Request, res: Response, next: NextFunction) {
        try {
            const rowtoken = req.headers["authorization"] || req.headers["x-access-token"];
     
            if (!rowtoken) {
                return sendResp(res, MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED);
            }
    
            const accessToken: any = rowtoken
                    .toString()
                    .replace("Bearer", " ")
                    .trim();
    
            if (!accessToken) {
                return sendResp(res, MESSAGES.ERROR.INVALID_SESSION_TOKEN);
            }
    
            let jwtPayload = await tokenManager.decodeToken({ accessToken });
            let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, CONSTANT.ACCOUNT_LEVEL.USER);
                // let isValid = await this.apiKeyFunction(request.headers.api_key);
                // if (!isValid) {
                //     return ({ isValid: false, credentials: { accessToken: accessToken, tokenData: {} } });
                //     // throw customException.unauthorizedAccessException();
                // } else {

                // let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, CONSTANT.ACCOUNT_LEVEL.USER);
                // console.log("DDF");
            if (SERVER.IS_REDIS_ENABLE) {
                let step1 = await redisClient.getValue(accessToken);
                if (!step1) {
                    if (SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        let step2 = loginHistoryDao.removeDeviceById({ "userId": tokenData.userId });
                    } else {
                        let step2 = loginHistoryDao.removeDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId });
                    }
                    throw customException.sessionExpiredException();
                } else {
                    if (SERVER.IN_ACTIVITY_SESSION) {
                        redisClient.setExp(accessToken, SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, step1);
                    }
                }
            }

            let userData: any = await userDao.findUserById({ "userId": tokenData.userId });

            if (!userData) {
                throw customException.userNotFoundException();
            } else {
                delete userData._id, delete userData.createdAt;
                if (userData.status === CONSTANT.STATUS.BLOCKED) {
                    throw customException.blockedException();
                } else if (userData.status === CONSTANT.STATUS.DELETED) {
                    throw customException.deletedException();
                } else {
                    let step3: any = await loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId, "salt": jwtPayload.payload.salt });
                    if (!step3) {
                        throw customException.sessionExpiredException();
                    } else {
                        userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                        
                        tokenData["userData"] = await appUtils.userLoginResponse(userData);

                        req.body.userData = userData;
                        req.body.accessToken = accessToken;
                    }
                }
            }
            next(); 

        } catch (error) {
            return handleError(res, error);
        }
    }
    
    async BasicAuth(req: Request, res: Response, next: NextFunction) {
        try {
            const rawToken = req.headers["authorization"] || req.headers["x-access-token"];
     
            if (!rawToken) {
                return sendResp(res, MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED);
            }
    
            const accessToken: any = rawToken
                    .toString()
                    .replace("Basic", " ")
                    .trim();
    
            if (!accessToken) {
                return sendResp(res, MESSAGES.ERROR.INVALID_SESSION_TOKEN);
            }

            const [ username, password ] = atob(accessToken).split(":");
            if (!username || !password || username !== SERVER.BASIC_AUTH.NAME || password !== SERVER.BASIC_AUTH.PASS) {
                throw customException.invalidTokenException();
            } 
                   
            next();             
        } catch (error) {
            return handleError(res, error);
        }
    }

    async socketVerify(params) {
        try {

            if (!params.token) {
                return MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED;
            }
    
            const accessToken: any = params.token
                    .toString()
                    .replace("Bearer", " ")
                    .trim();
    
            if (!accessToken) {
                return MESSAGES.ERROR.INVALID_SESSION_TOKEN;
            }
    
            let jwtPayload = await tokenManager.decodeToken({ accessToken });
            let tokenData = await tokenManager.verifyToken({ "accessToken": accessToken, "salt": jwtPayload.payload.salt }, CONSTANT.ACCOUNT_LEVEL.USER);

            if (SERVER.IS_REDIS_ENABLE) {
                let step1 = await redisClient.getValue(accessToken);
                if (!step1) {
                    if (SERVER.IS_SINGLE_DEVICE_LOGIN) {
                        let step2 = loginHistoryDao.removeDeviceById({ "userId": tokenData.userId });
                    } else {
                        let step2 = loginHistoryDao.removeDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId });
                    }
                    throw customException.sessionExpiredException();
                } else {
                    if (SERVER.IN_ACTIVITY_SESSION) {
                        redisClient.setExp(accessToken, SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000, step1);
                    }
                }
            }

            let userData: any = await userDao.findUserById({ "userId": tokenData.userId });

            if (!userData) {
                throw customException.userNotFoundException();
            } else {
                delete userData._id, delete userData.createdAt;
                if (userData.status === CONSTANT.STATUS.BLOCKED) {
                    throw customException.blockedException();
                } else if (userData.status === CONSTANT.STATUS.DELETED) {
                    throw customException.deletedException();
                } else {
                    let step3: any = await loginHistoryDao.findDeviceById({ "userId": tokenData.userId, "deviceId": tokenData.deviceId, "salt": jwtPayload.payload.salt });
                    if (!step3) {
                        throw customException.sessionExpiredException();
                    } else {
                        userData = _.extend(userData, { "deviceId": tokenData.deviceId, "accountLevel": tokenData.accountLevel, "platform": tokenData.platform, "userId": tokenData.userId, "lastLogin": step3.lastLogin });
                        
                        tokenData["userData"] = await appUtils.userLoginResponse(userData);

                        // req.body.userData = userData;
                        // req.body.accessToken = accessToken;

                        return userData
                    }
                }
            }

        } catch (error) {
            throw error;
        }
    }

    async apiKeyFunction(apiKey) {
        try {
            return (apiKey === SERVER.API_KEY) ? true : false;
        } catch (error) {
            throw error;
        }
    };
    
}
export const auth = new AuthToken();