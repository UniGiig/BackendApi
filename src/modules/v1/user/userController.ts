import * as config from "../../../config";
import * as userConstant from "./userConstant";
import { UserRequest, VerifyOtp, VerifyEmailOtp, UserData} from "../../../interface";
import { sendEmailOTP, sendOTP, verifyEmailOTP, verifyOTP } from "../../../lib/TwilioManager";
import { userDao } from "./userDao";
import * as tokenManger from '../../../utils/tokenManager'
import { UserType } from "./userModel";
import { verifyHash } from "../../../utils";

export class UserController {
    async studentSignup(params: UserRequest.StudentSignup) {
        try {
            const user = await userDao.studentSignup(params)
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendEmailOTP(params.email, params.platform === 'android')
            }
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            })
            return userConstant.MESSAGES.SUCCESS.SIGNUP({
                token: jwt
            })
        } catch (err) {
            return Promise.reject(err)
        }
    }

    async verifyEmailOtp(params: VerifyEmailOtp) {
        try {
            if (params.userData.email !== params.email) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = await verifyEmailOTP(params.email, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            await userDao.updateUserDetails({isEmailVerified: true}, params.userData)
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_VERIFIED({})
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async finishStudentSignup (params: UserRequest.FinishStudentSignup) {
        try {
            await userDao.finishStudentSignup(params)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async clientSignup(params: UserRequest.ClientSignup) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendOTP(params.mobileNo, params.countryCode, params.platform === 'android')
            }
            // For code simplicity, it is much easier to just add something here. 
            const user = await userDao.clientSignup(params)
            const jwt = tokenManger.generateUserToken({
                type: config.CONSTANT.TOKEN_TYPE.USER_SIGNUP,
                object: {
                    _id: user.id,
                    accountLevel: UserType.student,
                    platform: params.platform
                },
                salt: config.SERVER.JWT_CERT_KEY
            })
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
    async verifyOtp (params: VerifyOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = await verifyOTP(params.mobileNo, params.countryCode, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            const user = await userDao.updateUserDetails({ isMobileVerified: true }, params.userData)

            if (params.userData.status === config.CONSTANT.STATUS.ACTIVE) {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({userSignup: false})
            } else {
                return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED({userSignup: true})
            }
        } catch (error) {
            return Promise.reject(error);
        }
    };

    async finishClientSignup (params: UserRequest.FinishClientSignup) {
        try {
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
            const user = await userDao.findUserByEmailOrMobileNo({email: params.email})
            console.log(user);
            if (user.status === config.CONSTANT.STATUS.PENDING || user.status === config.CONSTANT.STATUS.DELETED) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_CREDENTIALS)
            }
            // Check the hash either way - time based attacks
            const hash = (user?.password) ? user.password : ''
            console.log(hash);
            
            
            if (await verifyHash(params.password, hash)) {
                const token = tokenManger.generateUserToken({
                    type: config.CONSTANT.TOKEN_TYPE.USER_LOGIN,
                    object: {
                        _id: user._id,
                        accountLevel: UserType.student,
                        platform: params.platform
                    }
                })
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

    isStudentSetup (params: UserData) {
        console.log(params.userData.status);
        console.log(config.CONSTANT.STATUS.ACTIVE)
        console.log(params.userData.status === config.CONSTANT.STATUS.ACTIVE)
        
        return userConstant.MESSAGES.SUCCESS.RESPONSE(params.userData.status === config.CONSTANT.STATUS.ACTIVE)
    }

    async studentSetup (params: UserRequest.StudentSetup) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendOTP(params.mobileNo, params.countryCode, params.userData.platform === 'android')
            }

            await userDao.updateUserDetails({
                firstName: params.firstName,
                lastName: params.lastName,

                countryCode: params.countryCode,
                mobileNo: params.mobileNo,
                zipcode: params.zipcode
            }, params.userData)

            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async studentSetupOtp (params: UserRequest.StudentSetupOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = await verifyOTP(params.mobileNo, params.countryCode, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            await userDao.updateUserDetails({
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

    async studentSetupFinish (params: UserRequest.StudentSetupFinish) {
        try {
            if (!params.userData.isMobileVerified) {
                return Promise.reject(userConstant.MESSAGES.ERROR.MOBILE_NO_NOT_REGISTERED)
            }
            await userDao.updateUserDetails({
                aboutYourSelf: params.about,
                status: config.CONSTANT.STATUS.ACTIVE
            }, params.userData)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async userData (params: UserRequest.UserDetails) {
        try {
            if (!params.userId) {
                params.userId = params.userData._id
            }
            return await userDao.userDetails(params)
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
            await userDao.updateUserDetails({isPushNotification: true, pushNotificationKey: params.key}, params.userData)
            return userConstant.MESSAGES.SUCCESS.UPDATED
        } catch (error) {
            return Promise.reject(error)
        }
    }
}
export const userController = new UserController();