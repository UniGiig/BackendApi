import * as config from "../../../config";
import * as userConstant from "./userConstant";
import * as _ from "lodash";
import { UserRequest, VerifyOtp, CreateOtp, CreateEmailOtp, VerifyEmailOtp} from "../../../interface";
import { sendEmailOTP, sendOTP, verifyEmailOTP, verifyOTP } from "../../../lib/TwilioManager";
import { userDao } from "./userDao";

export class UserController {
    
    async createEmailOtp(params: CreateEmailOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production") {
                sendEmailOTP(params.email)
            }
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_SENT
        } catch (err) {
            return Promise.reject(err)
        }
    }

    async verifyEmailOtp(params: VerifyEmailOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = verifyEmailOTP(params.email, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_VERIFIED
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async createOtp(params: CreateOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendOTP(params.phoneNumber, params.countryCode)
            }
            console.log('txt');
            
            return userConstant.MESSAGES.SUCCESS.OTP_SENT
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
                const result = verifyOTP(params.mobileNo, params.countryCode, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED

        } catch (error) {
            return Promise.reject(error);
        }
    };

    async createNewEmailOtp(params: CreateEmailOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendEmailOTP(params.email)
            }
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_SENT
        } catch (err) {
            return Promise.reject(err)
        }
    }

    async verifyNewEmailOtp(params: VerifyEmailOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = verifyEmailOTP(params.email, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            return userConstant.MESSAGES.SUCCESS.EMAIL_OTP_VERIFIED
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async finishStudentSignup (params: UserRequest.ClientSignup) {
        try {
            // await userDao.finishStudentSignup(params, )
        } catch (error) {
            return Promise.reject(error)
        }
    }

    async createNewOtp(params: CreateOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                sendOTP(params.phoneNumber, params.countryCode)
            }
            console.log('txt');
            
            return userConstant.MESSAGES.SUCCESS.OTP_SENT
        } catch (err) {
            return Promise.reject(err)
        }
    }

    /**
     * @function Verify Otp
     */
    async verifyNewOtp (params: VerifyOtp) {
        try {
            if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
                const result = verifyOTP(params.mobileNo, params.countryCode, Number(params.otp))
                if (!result) {
                    return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP);
                }
            } else if (params.otp !== Number(config.SERVER.DEFAULT_OTP)) {
                return Promise.reject(userConstant.MESSAGES.ERROR.INVALID_OTP)
            }
            return userConstant.MESSAGES.SUCCESS.OTP_VERIFIED

        } catch (error) {
            return Promise.reject(error);
        }
    };

    async finishClientSignup (params: UserRequest.ClientSignup) {
        try {
            // await userDao.finishClientSignup(params, )
        } catch (error) {
            return Promise.reject(error)
        }
    }
}
export const userController = new UserController();