"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config/constant");
exports.MESSAGES = {
    ERROR: {
        EMAIL_ALREADY_VERIFIED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.ACCOUNT_ALREADY_EXIST,
            "message": "Email has been already verified"
        },
        EMAIL_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "User with this email is already registered.",
            "type": "EMAIL_ALREADY_EXIST"
        },
        EMAIL_NOT_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Email does not exist.",
            "type": "EMPLOYEE_ID_NOT_EXIST"
        },
        EMAIL_OR_PHONE_REQUIRED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Either email or phone number is required.",
            "type": "EMAIL_OR_PHONE_REQUIRED"
        },
        CANNOT_CHANGE_PASSWORD: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "You cannot reset your password since you have logged in using Social Account.",
            type: "CANNOT_CHANGE_PASSWORD"
        },
        NOT_REQUEST_CHANGE_PASSWORD: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "You are not authrised to change password.",
            type: "NOT_REQUEST_CHANGE_PASSWORD"
        },
        INVALID_OLD_PASSWORD: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Old password is invalid.",
            "type": "INVALID_OLD_PASSWORD"
        },
        PASSWORD_IS_REQUIRED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Password is required.",
            "type": "PASSWORD_IS_REQUIRED"
        },
        MOBILE_NO_ALREADY_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "User with this mobile number is already fully registered.",
            "type": "MOBILE_NO_ALREADY_EXIST"
        },
        MOBILE_NO_NOT_REGISTERED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Please register your mobile number.",
            "type": "MOBILE_NO_NOT_REGISTERED"
        },
        SOCIAL_ACCOUNT_NOT_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.ACCOUNT_ALREADY_EXIST,
            "message": "Account with this social id does not exist.",
            "type": "SOCIAL_ACCOUNT_NOT_EXIST"
        },
        REFRESH_TOKEN_REQUIRED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Refresh token is required.",
            "type": "REFRESH_TOKEN_REQUIRED"
        },
        INVALID_REFRESH_TOKEN: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Invalid refresh token.",
            "type": "INVALID_REFRESH_TOKEN"
        },
        INVALID_OTP: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Wrong OTP entered",
            "type": "INVALID_OTP"
        },
        USER_NOT_EXISTS: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Sorry, this email id does exist at UniGig.",
            type: "USER_NOT_EXISTS"
        },
        USER_NOT_FOUND: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "User not found.",
            type: "USER_NOT_FOUND"
        },
        EMAIL_IS_REQUIRED: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Sorry, Email Id is not avalable to send link.",
            type: "EMAIL_IS_REQUIRED"
        },
        INVALID_CATEGORY: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "The categories provided are invalid",
        },
        INVALID_CREDENTIALS: {
            statusCode: config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Incorrect username or password",
            type: "INVALID_CREDENTIALS"
        }
    },
    SUCCESS: {
        SIGNUP: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Your account has been created successfully.",
                "type": "SIGNUP",
                "data": data
            };
        },
        OTP_SEND_SUCCESSFULLY: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Otp resend successfully.",
                "type": "OTP_RESEND",
                "data": data
            };
        },
        EMAIL_OTP_SENT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "OTP has been sent to the specified email address",
            "type": "OTP_SENT"
        },
        EMAIL_OTP_VERIFIED: data => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Otp verified successfully.",
                "type": "OTP_VERIFIED",
                "data": data
            };
        },
        EMAIL_OTP_ALREADY_VERIFIED: data => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Otp already verified.",
                "type": "EMAIL_OTP_ALREADY_VERIFIED",
                "data": data
            };
        },
        OTP_SENT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
            "message": "OTP has been sent to the specified phone number",
            "type": "OTP_SENT"
        },
        OTP_VERIFIED: data => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Otp verified successfully.",
                "type": "OTP_VERIFIED",
                data
            };
        },
        UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "The user data has been succesfully been updated",
            "type": "UPDATED"
        },
        ACCOUNT_CLOSED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.UPDATED,
            "message": "Your account is closed successfully",
            "type": "ACCOUNT_CLOSED"
        },
        CHANGE_PASSWORD: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Password changed successfully.",
            "type": "CHANGE_PASSWORD"
        },
        SETTING_UPDATED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Setting updated successfully",
                "type": "SETTING_UPDATED",
                "data": data
            };
        },
        LOGIN: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Logged In Successfully.",
                "type": "LOGIN",
                "data": data
            };
        },
        LOGIN_OTP_SENT: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.LOGIN_OTP,
                "message": "Log-in Otp Sent Successfully.",
                "type": "LOGIN_OTP_SENT",
                "data": data
            };
        },
        EMAIL_ALREADY_VERIFIED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Email already verified",
                "type": "EMAIL_ALREADY_VERIFIED",
                "data": data
            };
        },
        FORGOT_PASSWORD_EMAIL: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Please check your e-mail for verification OTP",
                "type": "FORGOT_PASSWORD_ON_EMAIL",
                data
            };
        },
        FORGOT_PASSWORD_MOBILE_NO: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "OTP has been send to your registered phone number.",
                "type": "FORGOT_PASSWORD_ON_PHONE",
                data
            };
        },
        ADDRESS_ADD: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Address Added Successfully.",
                "type": "ADDRESS_ADD",
                "data": data
            };
        },
        ADDRESS_DELETED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Address Deleted Successfully.",
            "type": "ADDRESS_DELETED"
        },
        ADDRESS_UPDATED: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Address updated successfully.",
            "type": "ADDRESS_UPDATED"
        },
        MOBILE_NUMBER_UPDATE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Phone no updated successfully.",
                "type": "MOBILE_NUMBER_UPDATE",
                "data": data
            };
        },
        CHANGE_FORGOT_PASSWORD: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Password changed successfully.",
            "type": "CHANGE_FORGOT_PASSWORD"
        },
        LOGOUT: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Logout successfully.",
            "type": "LOGOUT"
        },
        USER_LIST: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "User list get successfully.",
                "type": "USER_LIST",
                "data": data
            };
        },
        EXPORT_USER: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Users export successfully.",
                "type": "EXPORT_USER",
                "data": data
            };
        },
        BLOCK_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "User account successfully blocked.",
            "type": "BLOCK_USER"
        },
        UNBLOCK_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "User account successfully unblocked.",
            "type": "UNBLOCK_USER"
        },
        MULTI_BLOCK_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Users account successfully blocked.",
            "type": "BLOCK_USER"
        },
        MULTI_UNBLOCK_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Users account successfully unblocked.",
            "type": "UNBLOCK_USER"
        },
        DELETE_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "User deleted successfully.",
            "type": "DELETE_USER"
        },
        USER_DETAILS: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "User details get successfully.",
                "type": "USER_DETAILS",
                "data": data
            };
        },
        PROFILE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "User profile get successfully.",
                "type": "PROFILE",
                "data": data
            };
        },
        RESPONSE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Resonse get successfully.",
                "type": "RESPONSE",
                "data": data
            };
        },
        IMPORT_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Users imported successfully.",
            "type": "IMPORT_USER"
        },
        RESEND_EMAIL_SUCCESSFULLY: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Email resend successfully",
                "type": "RESEND_EMAIL_SUCCESSFULLY",
                "data": data
            };
        },
        CONTACT_US: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Thank you for contacting us, we will get in touch with you"
        }
    }
};
//# sourceMappingURL=userConstant.js.map