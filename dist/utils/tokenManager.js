"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decodeToken = exports.verifyToken = exports.generateUserToken = exports.generateAdminToken = void 0;
const Jwt = require("jsonwebtoken");
const constant_1 = require("../config/constant");
const customException_1 = require("../config/customException");
const environment_1 = require("./../config/environment");
let customException = new customException_1.CustomException();
let generateAdminToken = async function (params) {
    try {
        if (params.type === "CREATE_ADMIN" || params.type === "FORGOT_PASSWORD") {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min
        }
        else if (params.type === "ADMIN_LOGIN") {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: environment_1.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000 }); // 180 days (in secs)
        }
    }
    catch (error) {
        throw customException.tokenGenerateException(error);
    }
};
exports.generateAdminToken = generateAdminToken;
let generateUserToken = function (params) {
    try {
        if (params.type === constant_1.CONSTANT.TOKEN_TYPE.USER_SIGNUP || params.type === constant_1.CONSTANT.TOKEN_TYPE.USER_LOGIN) {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: environment_1.SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000 }); // 180 days
        }
        else if (params.type === constant_1.CONSTANT.TOKEN_TYPE.FORGOT_PASSWORD) {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min
        }
        else if (params.type === constant_1.CONSTANT.TOKEN_TYPE.VERIFY_OTP) {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: "60m" }); // 60 min
        }
        else if ((params === null || params === void 0 ? void 0 : params.type) === constant_1.CONSTANT.TOKEN_TYPE.CHANGE_PASSWORD) {
            return Jwt.sign(params.object, environment_1.SERVER.JWT_CERT_KEY, { algorithm: environment_1.SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min	
        }
    }
    catch (error) {
        throw customException.tokenGenerateException(error);
    }
};
exports.generateUserToken = generateUserToken;
let verifyToken = async function (params, accountLevel) {
    try {
        // This code all does the same thing. We don't need this extra switch statement
        /*
        switch (accountLevel) {
            case "common":
                return await Jwt.verify(params.accessToken, SERVER.JWT_CERT_KEY, { algorithms: [SERVER.JWT_ALGO] });
            case CONSTANT.ACCOUNT_LEVEL.ADMIN:
                return await Jwt.verify(params.accessToken, SERVER.JWT_CERT_KEY, { algorithms: [SERVER.JWT_ALGO] });
            case CONSTANT.ACCOUNT_LEVEL.USER:
                return await Jwt.verify(params.accessToken, SERVER.JWT_CERT_KEY, { algorithms: [SERVER.JWT_ALGO] });
        }
        // */
        return await Jwt.verify(params.accessToken, environment_1.SERVER.JWT_CERT_KEY, { algorithms: [environment_1.SERVER.JWT_ALGO] });
    }
    catch (error) {
        console.log("verifyToken=======================>", error);
        throw customException.invalidTokenException();
    }
};
exports.verifyToken = verifyToken;
let decodeToken = async function (params) {
    try {
        let jwtPayload = Jwt.decode(params.accessToken, { complete: true });
        if (!jwtPayload) {
            throw customException.invalidTokenException();
        }
        else {
            return jwtPayload;
        }
    }
    catch (error) {
        console.log("decodeToken=======================>", error);
        throw customException.invalidTokenException();
    }
};
exports.decodeToken = decodeToken;
//# sourceMappingURL=tokenManager.js.map