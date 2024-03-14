"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOTP = exports.sendOTP = exports.verifyEmailOTP = exports.sendEmailOTP = void 0;
const config = require("../config");
const appUtils = require("../utils/appUtils");
const message_constant_1 = require("../config/message.constant");
let client;
if (config.SERVER.ENVIRONMENT === "production" || config.SERVER.ENVIRONMENT === "staging") {
    client = {}; // require("twilio")(config.SERVER.TWILIO.ACCOUNT_SID, config.SERVER.TWILIO.AUTH_TOKEN);
}
else {
    client = {};
}
function _validateNumber(countryCode, mobileNo) {
    if (!appUtils.isValidMobileNumber(countryCode + "" + mobileNo)) {
        return Promise.reject(message_constant_1.MESSAGES.ERROR.INVALID_MOBILE_NUMBER);
    }
}
function sendEmailOTP(email, android) {
    client.verify.v2.services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verifications.create({
        to: email,
        channel: 'email',
        appHash: (android && config.CONSTANT.APP_HASH)
    });
}
exports.sendEmailOTP = sendEmailOTP;
async function verifyEmailOTP(email, otp) {
    const result = await client.verify.v2
        .services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verificationChecks.create({
        to: email,
        code: otp
    });
    return (result.status == 'approved');
}
exports.verifyEmailOTP = verifyEmailOTP;
function sendOTP(phoneNumber, countryCode, android) {
    _validateNumber(countryCode, phoneNumber).catch(e => {
        throw e;
    });
    client.verify.v2.services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verifications.create({
        to: '+' + countryCode + phoneNumber,
        channel: 'sms',
        appHash: (android && config.CONSTANT.APP_HASH)
    });
}
exports.sendOTP = sendOTP;
async function verifyOTP(phoneNumber, countryCode, otp) {
    await _validateNumber(countryCode, phoneNumber);
    const result = await client.verify.v2
        .services(config.SERVER.TWILIO.TWILIO_NUMBER)
        .verificationChecks.create({ to: '+' + countryCode + otp, code: otp });
    return (result.status == 'approved');
}
exports.verifyOTP = verifyOTP;
//# sourceMappingURL=TwilioManager.js.map