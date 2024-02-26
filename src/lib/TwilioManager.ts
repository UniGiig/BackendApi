import * as config from '../config'
import * as appUtils from "../utils/appUtils";
import { MESSAGES } from "../config/message.constant";

let client;
if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
    client = {}; // require("twilio")(config.SERVER.TWILIO.ACCOUNT_SID, config.SERVER.TWILIO.AUTH_TOKEN);
} else {
    client = {}
}

function _validateNumber(countryCode, mobileNo) {
	if (!appUtils.isValidMobileNumber(countryCode + "" + mobileNo)) {
		return Promise.reject(MESSAGES.ERROR.INVALID_MOBILE_NUMBER);
	}
}

export function sendEmailOTP(email: string, android: boolean) {
    client.verify.v2.services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verifications.create({
            to: email,
            channel: 'email',
            appHash: (android && config.CONSTANT.APP_HASH)
        })
}

export async function verifyEmailOTP(email: string, otp: number) {
    const result = await client.verify.v2
        .services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verificationChecks.create({ 
            to: email, 
            code: otp 
        })
    return (result.status == 'approved')
}

export function sendOTP(phoneNumber: string, countryCode: string, android: boolean) {
    _validateNumber(countryCode, phoneNumber).catch(e => {
        throw e;
    })
    client.verify.v2.services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verifications.create({
            to: '+' + countryCode + phoneNumber,
            channel: 'sms',
            appHash: (android && config.CONSTANT.APP_HASH)
        })
}

export async function verifyOTP(phoneNumber: string, countryCode: string, otp: number) {
    await _validateNumber(countryCode, phoneNumber)
    const result = await client.verify.v2
        .services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verificationChecks.create({ to: '+' + countryCode + otp, code: otp })
    return (result.status == 'approved')
}