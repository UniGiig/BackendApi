"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config/constant");
exports.MESSAGES = {
    ERROR: {
        EMAIL_NOT_EXIST: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            "message": "Email does not exist.",
            "type": "EMPLOYEE_ID_NOT_EXIST"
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
        OTP_VERIFIED: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.CREATED,
                "message": "Otp verified successfully.",
                "type": "OTP_VERIFIED",
                "data": data
            };
        },
        CHANGE_PASSWORD: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Password changed successfully.",
            "type": "CHANGE_PASSWORD"
        },
        LOGIN: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "Logged In successfully.",
                "type": "LOGIN",
                "data": data
            };
        },
        FORGOT_PASSWORD_EMAIL: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Please check your e-mail for password reset link.",
            "type": "FORGOT_PASSWORD_ON_EMAIL"
        },
        FORGOT_PASSWORD_ON_PHONE: (data) => {
            return {
                "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
                "message": "OTP has been send to your registered phone no.",
                "type": "FORGOT_PASSWORD_ON_PHONE",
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
                "type": "PROFILE",
                "data": data
            };
        },
        IMPORT_USER: {
            "statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
            "message": "Users imported successfully.",
            "type": "IMPORT_USER"
        }
    }
};
//# sourceMappingURL=adminUserConstant.js.map