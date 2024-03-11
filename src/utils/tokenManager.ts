"use strict";

import * as _ from "lodash";
import * as Jwt from "jsonwebtoken";

import { CONSTANT } from "../config/constant";
import { CustomException } from "../config/customException";
import { SERVER } from "./../config/environment";
import { GenerateUserToken } from "../interface";

let customException = new CustomException();

export let generateAdminToken = async function (params) {
	try {
		if (params.type === "CREATE_ADMIN" || params.type === "FORGOT_PASSWORD") {
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min
		} else if (params.type === "ADMIN_LOGIN") {
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000 }); // 180 days (in secs)
		}
	} catch (error) {
		throw customException.tokenGenerateException(error);
	}
};

export let generateUserToken = function (params: GenerateUserToken): String {
	try {
		if (params.type === CONSTANT.TOKEN_TYPE.USER_SIGNUP || params.type === CONSTANT.TOKEN_TYPE.USER_LOGIN) {
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: SERVER.LOGIN_TOKEN_EXPIRATION_TIME / 1000 }); // 180 days
		} else if (params.type === CONSTANT.TOKEN_TYPE.FORGOT_PASSWORD) {
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min
		} else if (params.type === CONSTANT.TOKEN_TYPE.VERIFY_OTP) {
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: "60m" }); // 60 min
		} else if (params?.type === CONSTANT.TOKEN_TYPE.CHANGE_PASSWORD){
			return Jwt.sign(params.object, SERVER.JWT_CERT_KEY, { algorithm: SERVER.JWT_ALGO, expiresIn: "10m" }); // 10 min	
		}
	} catch (error) {
		throw customException.tokenGenerateException(error);
	}
};

export let verifyToken = async function (params: { accessToken: string }, accountLevel: string): Promise<any> {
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
		return await Jwt.verify(params.accessToken, SERVER.JWT_CERT_KEY, { algorithms: [SERVER.JWT_ALGO] });
	} catch (error) {
		console.log("verifyToken=======================>", error);
		throw customException.invalidTokenException();
	}
};

export let decodeToken = async function (params): Promise<any> {
	try {
		let jwtPayload = Jwt.decode(params.accessToken, { complete: true });
		if (!jwtPayload) {
			throw customException.invalidTokenException();
		} else {
			return jwtPayload;
		}
	} catch (error) {
		console.log("decodeToken=======================>", error);
		throw customException.invalidTokenException();
	}
};

// export let refreshToken = async function (params, accountLevel) {
// 	try {
// 		switch (accountLevel) {
// 			case CONSTANT.ACCOUNT_LEVEL.ADMIN:
// 				return await jwtRefresh.refresh(params, "180d", SERVER.JWT_CERT_KEY);
// 			case CONSTANT.ACCOUNT_LEVEL.USER:
// 				return await jwtRefresh.refresh(params.object, "180d", params.salt);
// 		}
// 	} catch (error) {
// 		console.log("refreshToken=======================>", error);
// 		throw customException.invalidTokenException();
// 	}
// };