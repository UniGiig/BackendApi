"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.smsManager = exports.SmsManager = void 0;
const AWS = require("aws-sdk");
const appUtils = require("../utils/appUtils");
const config = require("../config");
const node_fetch_1 = require("node-fetch");
const message_constant_1 = require("../config/message.constant");
class SmsManager {
    constructor() {
        this.smsCounter = 0;
    }
    // console.log("TT", config.SERVER.TWILIO.ACCOUNT_SID);
    async sendMessageViaBulkSmsPlan(mobileNo, message, sms_type) {
        const url = process.env["BULK_SMS_URL"];
        const body = {
            api_id: process.env["BULK_SMS_API_KEY"],
            api_password: process.env["BULK_SMS_API_PASSWORD"],
            sms_type: sms_type,
            sms_encoding: "Text",
            sender: process.env["BULK_SMS_SENDER_ID"],
            number: mobileNo,
            message,
        };
        const options = {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        };
        console.log(url);
        return new Promise((resolve, reject) => {
            (0, node_fetch_1.default)(url, options)
                .then(res => res.json())
                .then((json) => {
                console.log("Success", json);
                resolve(json);
            })
                .catch(err => {
                console.log("Error", err);
                reject(err);
            });
        });
    }
    async sendMessageViaTwilio(countryCode, mobileNo, body) {
        let smsCounter = 0;
        console.log("SID", config.SERVER.TWILIO.ACCOUNT_SID, "token", config.SERVER.TWILIO.AUTH_TOKEN, "Number", config.SERVER.TWILIO.TWILIO_NUMBER);
        // // Twilio Constants
        const TWILIO_NUMBER = config.SERVER.TWILIO.TWILIO_NUMBER;
        const client = require("twilio")(config.SERVER.TWILIO.ACCOUNT_SID, config.SERVER.TWILIO.AUTH_TOKEN);
        return client.messages.create({
            to: countryCode ? "+" + countryCode + mobileNo : "+" + mobileNo,
            from: TWILIO_NUMBER,
            body: body,
        })
            .then(function (data) {
            smsCounter++;
        })
            .catch(function (error) {
            throw error;
        });
    }
    async sendMessageViaAWS(countryCode, mobileNo, body) {
        // Set region
        AWS.config.update({
            region: config.SERVER.SNS.REGION,
            accessKeyId: config.SERVER.SNS.ACCESS_KEY_ID,
            secretAccessKey: config.SERVER.SNS.SECRET_ACCESS_KEY
        });
        console.log("AWS SMS", countryCode ? "+" + countryCode + mobileNo : "+" + mobileNo);
        console.log("AWS CRED", {
            region: config.SERVER.SNS.REGION,
            accessKeyId: config.SERVER.SNS.ACCESS_KEY_ID,
            secretAccessKey: config.SERVER.SNS.SECRET_ACCESS_KEY
        });
        const params = {
            attributes: {
                DefaultSMSType: "Transactional",
                DefaultSenderID: "VEGEAS",
                // 'DefaultSMSType': 'Promotional' /* lowest cost */
            }
        };
        // Create promise and SNS service object
        const publishTextPromise = new AWS.SNS({ apiVersion: "2010-03-31" });
        publishTextPromise.setSMSAttributes(params);
        publishTextPromise.publish({
            Message: body,
            PhoneNumber: countryCode ? "+" + countryCode + mobileNo : "+" + mobileNo,
        }, (err, data) => {
            if (err) {
                console.log(err, err.stack); // an error occurred
            }
            else {
                console.log("MessageID...... is ", data);
                this.smsCounter++; // successful response
            }
        });
    }
    async _validateNumber(countryCode, mobileNo) {
        if (!appUtils.isValidMobileNumber(countryCode + "" + mobileNo)) {
            return Promise.reject(message_constant_1.MESSAGES.ERROR.INVALID_MOBILE_NUMBER);
        }
        if (config.SERVER.ENVIRONMENT !== "production" && this.smsCounter > 100) {
            return Promise.reject(message_constant_1.MESSAGES.ERROR.BLOCKED_MOBILE);
        }
    }
    async _sendMessage(countryCode, mobileNo, body) {
        try {
            this._validateNumber(countryCode, mobileNo);
            if (config.SERVER.SMS_TYPE === config.CONSTANT.SMS_SENDING_TYPE.AWS_SDK) {
                console.log("Aws Message");
                return this.sendMessageViaAWS(countryCode, mobileNo, body);
            }
            else if (config.SERVER.SMS_TYPE === config.CONSTANT.SMS_SENDING_TYPE.TWILIO) {
                return this.sendMessageViaTwilio(countryCode, mobileNo, body);
            }
        }
        catch (error) {
            console.log(".........................", error);
            return Promise.reject(error);
        }
    }
    async sendOtpMessage(countryCode, mobileNo, otp) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.SEND_OTP.replace("OTP_NUMBER", String(otp)); //.replace("Name", name)
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentHired(countryCode, mobileNo, giigName, clientName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.HIRED_STUDENT.replace("GIIG_NAME", giigName).replace("CLIENT_NAME", clientName);
            console.log("Sms", sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentApplied(countryCode, mobileNo, giigName, studentName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.STUDENT_APPLIED.replace("STUDENT_NAME", studentName).replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentGigCompleted(countryCode, mobileNo, giigName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.GIG_COMPLETED.replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentGigRated(countryCode, mobileNo, giigName, clientName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.STUDENT_RATED.replace("CLIENT_NAME", clientName).replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentGigCancelled(countryCode, mobileNo, giigName, clientName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.STUDENT_GIG_CANCELLED.replace("CLIENT_NAME", clientName).replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async studentGigRescheduled(countryCode, mobileNo, giigName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.STUDENT_GIG_RESCEDULED.replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
    async clientGigCancelled(countryCode, mobileNo, giigName, studentName) {
        try {
            const sms = config.CONSTANT.SMS.TEMPLATES.CLIENT_GIIG_CANCELLED.replace("STUDENT_NAME", studentName).replace("GIIG_NAME", giigName);
            console.log(sms);
            return await this._sendMessage(countryCode, mobileNo, sms);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    ;
}
exports.SmsManager = SmsManager;
exports.smsManager = new SmsManager();
//# sourceMappingURL=SmsManager.js.map