import * as config from "../../../config";
import * as userConstant from "./userConstant";
import { UserRequest, VerifyOtp, VerifyEmailOtp, UserData } from "../../../interface";
// import { sendEmailOTP, sendOTP, verifyEmailOTP, verifyOTP } from "../../../lib/TwilioManager";
import { userDao } from "./userDao";
import * as tokenManger from '../../../utils/tokenManager'
import { UserType } from "./userModel";
import { verifyHash } from "../../../utils";
import { smsManager } from "./../../../lib/SmsManager";
import { mailManager } from "./../../../lib/MailManager";
import * as appUtils from "../../../utils/appUtils";
import { MESSAGES } from "./userConstant";
import * as MESSAGE_CONSTANTS from '../../../config/message.constant';
import { loginHistoryDao } from "../loginHistory";
import { decodeToken, verifyToken } from "../../../utils/tokenManager";
export class UserController {
    async studentSignup(params: UserRequest.StudentSignup) {
        try {

            const existingUser = await userDao.getUserByEmail(params);
            if (existingUser?.status === config.CONSTANT.STATUS.ACTIVE || existingUser?.status === config.CONSTANT.STATUS.INACTIVE) {
                return Promise.reject(MESSAGES.ERROR.EMAIL_ALREADY_EXIST)
            }

            params.hash = await appUtils.encryptHashPassword(params.password);

            const otp = await appUtils.getRandomOtp();
            let user: any = {};
            if (existingUser?.status === config.CONSTANT.STATUS.PENDING) {
                params.userId = existingUser._id;
                user = await userDao.modifyUser({ ...params, otp });
            } else {
                user = await userDao.createUser({ ...params, otp });
                params.userId = user._id;
            }

            //if (config.SERVER.ENVIRONMENT !== "development") {
                mailManager.sendStudentSignup({
                    email: params.email,
                    otp
                });
            //}

            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            });


            await loginHistoryDao.removeDeviceById({ "userId": user._id });
            loginHistoryDao.createUserLoginHistory(params);

            return userConstant.MESSAGES.SUCCESS.SIGNUP({
                token: jwt
            })
        } catch (err) {
            return Promise.reject(err)
        }
    }

    async verifyEmailOtp(params: VerifyEmailOtp) {
        try {
            const user = await userDao.findUserById(params.userData);

            if (user?.isEmailVerified) {
                return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_ALREADY_VERIFIED({})
            }

            if (user?.email !== params.email) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }

            if (config.SERVER.ENVIRONMENT === "development" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }

            // if (user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }

            await userDao.updateUser({ isEmailVerified: true }, params.userData)
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_VERIFIED({})
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async finishStudentSignup(params: UserRequest.FinishStudentSignup) {
        try {
            await userDao.finishStudentSignup(params)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async clientSignup(params: UserRequest.ClientSignup) {
        try {
            params.userType = config.CONSTANT.USER_TYPES.client;

            const existingUser = await userDao.getUserByMobileNo(params, params.userType);
            const otp = await appUtils.getRandomOtp();

            params.otp = otp;
            
            if (config.SERVER.ENVIRONMENT !== "development") {
                smsManager.sendOtpMessage(params.countryCode, params.mobileNo, otp);
            }

            
            params.fullMobileNo = params.countryCode + params.mobileNo

            let user: any = {};
            if (!existingUser) {
                user = await userDao.createUser(params);
                params.userId = user._id;
            } else {
                user = existingUser;
                params.userId = existingUser._id;
                await userDao.modifyUser(params);
            }

            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user._id,
                    accountLevel: config.CONSTANT.USER_TYPES.client,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            })

            await loginHistoryDao.removeDeviceById({ "userId": user._id });

            loginHistoryDao.createUserLoginHistory(params);

            return userConstant.MESSAGES.SUCCESS.SIGNUP({
                token: jwt
            })
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * @function Verify Otp
     */
    async verifyOtp(params: VerifyOtp) {
        try {

            const user = await userDao.findUserById(params.userData);

            // if (user?.isMobileVerified) {
            //     return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_ALREADY_VERIFIED({ userSignup: true })
            // }

            if (user?.mobileNo !== params.mobileNo) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }

            if (config.SERVER.ENVIRONMENT === "development" || config.SERVER.OTP_VERIFICATION === "skip" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }

            // if (user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }

            const userData = await userDao.updateUser({ isMobileVerified: true }, params.userData)

            if (params.userData.status === config.CONSTANT.STATUS.ACTIVE) {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({ userSignup: false })
            } else {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({ userSignup: true })
            }
        } catch (error) {
            return Promise.reject(error);
        }
    };

    async finishClientSignup(params: UserRequest.FinishClientSignup) {
        try {

            params.isProfileCompleted = true;

            await userDao.updateUserDetails({
                firstName: params.firstName,
                lastName: params.lastName,
                address: params.address,
                isPushNotification: !!params.pushNotificationKey,
                pushNotificationKey: params.pushNotificationKey,
                status: config.CONSTANT.STATUS.ACTIVE
            }, params.userData)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async studentLogin(params: UserRequest.StudentLogin) {
        try {
            params.userType = config.CONSTANT.USER_TYPES.student;

            const user = await userDao.findUserByEmailOrMobileNo({ email: params.email }, params.userType)
            console.log(user);
            if (user.status === config.CONSTANT.STATUS.PENDING || user.status === config.CONSTANT.STATUS.DELETED) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS)
            }
            // Check the hash either way - time based attacks
            const hash = (user?.hash) ? user.hash : ''
            console.log("hash", hash);


            if (await verifyHash(params.password, hash)) {
                const token = tokenManger.generateUserToken({
                    type: config.CONSTANT.TOKEN_TYPE.USER_LOGIN,
                    object: {
                        _id: user._id,
                        accountLevel: UserType.student,
                        platform: params.platform
                    }
                });

                params.userId = user._id;

                await loginHistoryDao.removeDeviceById({ "userId": user._id });
                loginHistoryDao.createUserLoginHistory(params);

                return userConstant.MESSAGES.SUCCESS.LOGIN({
                    token,
                    status: user.status === config.CONSTANT.STATUS.ACTIVE
                })
            } else {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS)
            }
        } catch (error) {

            // return Promise.reject(error)
            // There are 2 promises that may go wrong, finding the user(account doesn't exist) or verifying the hash(corrupted data)
            // I find it reasonable to return invalid credentials on these cases.
            return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS)
        }
    }

    isStudentSetup(params: UserData) {
        console.log(params.userData.status);
        console.log(config.CONSTANT.STATUS.ACTIVE)
        console.log(params.userData.status === config.CONSTANT.STATUS.ACTIVE)

        return userConstant.MESSAGES.SUCCESS.RESPONSE(params.userData.status === config.CONSTANT.STATUS.ACTIVE)
    }

    async studentSetup(params: UserRequest.StudentSetup) {
        try {
            const otp = await appUtils.getRandomOtp();
            
            if (config.SERVER.ENVIRONMENT !== "development") {
                smsManager.sendOtpMessage(params.countryCode, params.mobileNo, otp);
            }

            await userDao.updateUserDetails({
                firstName: params.firstName,
                lastName: params.lastName,
                otpCreated: new Date(),
                otp: otp,
                linkedInURL: params.linkedInURL,
                countryCode: params.countryCode,
                mobileNo: params.mobileNo,
                zipcode: params.zipcode
            }, params.userData)

            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async studentSetupOtp(params: UserRequest.StudentSetupOtp) {
        try {
            const user = await userDao.findUserById(params.userData);

            if (config.SERVER.ENVIRONMENT === "development" ? params.otp !== config.SERVER.DEFAULT_OTP && user.otp !== params.otp : user.otp !== params.otp) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            }

            // if (user.otp !== params.otp) {
            //     return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
            // }

            await userDao.updateUser({
                isMobileVerified: true,
                mobileNo: params.mobileNo,
                countryCode: params.countryCode,
                fullMobileNo: params.countryCode + params.mobileNo
            }, params.userData)
            return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({})
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async studentSetupFinish(params: UserRequest.StudentSetupFinish) {
        try {
            if (!params.userData.isMobileVerified) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED)
            }

            params.isProfileCompleted = true;

            await userDao.updateUserDetails({
                aboutYourSelf: params.about,
                status: config.CONSTANT.STATUS.ACTIVE
            }, params.userData)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async userData(params: UserRequest.UserDetails) {
        try {
            if (!params.userId) {
                params.userId = params.userData._id
            }
            const res = await userDao.userDetails(params);
            if (res === null){
                return Promise.reject(MESSAGES.ERROR.USER_NOT_FOUND);
            }
            return res;
        } catch (error) {
            return Promise.reject(MESSAGES.ERROR.USER_NOT_EXISTS)
        }
    }

    async updateUserProfile(params: UserRequest.UserDetails) {
        try {
            if (!params.userId) {
                params.userId = params.userData._id
            }

            params.isProfileCompleted = true;

            const userDetails = await userDao.updateProfileDetails(params);

            const loginResponse = await appUtils.userLoginResponse(userDetails);
            return config.MESSAGES.SUCCESS.RESPONSE(loginResponse)
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async getProfilePic(params: UserData) {
        try {
            return {
                data: params.userData.profilePicture
            }
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async saveProfilePic(params) {
        try {

            await userDao.updateUserDetails({
                profilePicture: params.profilePicURL
            }, params.userData)
            return userConstant.MESSAGES.SUCCESS.PROFILE({})
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async addPushKey(params) {
        try {
            await loginHistoryDao.updateDeviceToken({ userId: params.userData._id, deviceToken: params.pushKey });
            await userDao.updateUser({ isPushNotification: true, pushNotificationKey: params.pushKey }, params.userData)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async closeAccount(params) {
        try {
            
            await userDao.updateUser({ status: config.CONSTANT.STATUS.DELETED }, params.userData);

            return userConstant.MESSAGES.SUCCESS.ACCOUNT_CLOSED;
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async requestForResetPassword(params) {
        try {
            const userDetails = await userDao.getUserByEmail(params);
            if(!userDetails || !userDetails?.email){
                return Promise.reject(MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            const otp = await appUtils.getRandomOtp();
            const response = await mailManager.sendEmailForChangePassword({ email: userDetails.email, otp });
            console.log("email response for OTP =>", response);
            params = {
                userId: userDetails?._id
            }
            console.log("user updation params =>", params);
            const updatedUser = await userDao.modifyUser({...params, otp});
            console.log("updated user details =>", updatedUser);
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_SENT;
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async verifyResetPasswordOTP(params) {
        try {
            const userDetails = await userDao.getUserByEmail(params);
            if(!userDetails || !userDetails?.email){
                return Promise.reject(MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            if(params?.otp !== userDetails?.otp){
                return Promise.reject(MESSAGES.ERROR.INVALID_OTP);
            }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.CHANGE_PASSWORD,
                object: {
                    _id: userDetails?._id,
                    accountLevel: config.CONSTANT.USER_TYPES.student,
                    platform: params.platform,
                    otp: userDetails?.otp
                },
                salt: config.SERVER.JWT_CERT_KEY
            })
            console.log("generated jwt =>", jwt);
            return config.MESSAGES.SUCCESS.RESPONSE({ jwt })
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async resetPasswordByOTPEmail(token, params) {
        try {
            let jwtPayload = await decodeToken({ accessToken: token });
            console.log("jwt payload =>", jwtPayload);
            if(!jwtPayload){
                return Promise.reject(MESSAGE_CONSTANTS.MESSAGES.ERROR.INVALID_TOKEN);
            }
            const userDetails = await userDao.findUserById({_id: jwtPayload?.payload?._id});
            console.log("user details =>", userDetails);
            if(!userDetails || !userDetails?.email){
                return Promise.reject(MESSAGES.ERROR.USER_NOT_EXISTS);
            }
            if(jwtPayload?.payload?.otp !== userDetails?.otp){
                return Promise.reject(MESSAGES.ERROR.INVALID_OTP);
            }
            if(!params?.password){
                return Promise.reject(MESSAGES.ERROR.PASSWORD_IS_REQUIRED)
            }
            params.hash = await appUtils.encryptHashPassword(params.password);
            console.log("params by hashing password =>", params);
            params = {
                hash: params?.hash,
                userId: userDetails?._id,
                otp: null
            }
            console.log("params to be updated =>", params);
            const userUpdate = await userDao.modifyUser({...params})
            console.log("updated user details =>", userUpdate);
            return userConstant.MESSAGES.SUCCESS.CHANGE_PASSWORD;
        } catch (error) {
            return Promise.reject(error);
        }
    }
}
export const userController = new UserController();