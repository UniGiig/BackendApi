"use strict";

import { MESSAGES } from "./message.constant";
import * as Boom from "boom";

export class CustomException {

	constructor() { }

	tokenGenerateException(error: any) {
		return new Exception(MESSAGES.ERROR.TOKEN_GENERATE_ERROR(error));
	}
	invalidTokenException() {
		return new Exception(MESSAGES.ERROR.INVALID_TOKEN);
	}
	unauthorizedAccessException() {
		return new Exception(MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
	}
	accessDeniedException() {
		return new Exception(MESSAGES.ERROR.ACCESS_DENIED);
	}
	userNotFoundException() {
		console.log("Debubgging::")
		return new Exception(MESSAGES.ERROR.USER_NOT_FOUND);
	}
	blockedException() {
		return new Exception(MESSAGES.ERROR.BLOCKED);
	}
	deletedException() {
		return new Exception(MESSAGES.ERROR.DELETED);
	}
	sessionExpiredException() {
		return new Exception(MESSAGES.ERROR.SESSION_EXPIRED);
	}
}

export class Exception {

	constructor(error: any) {
		let self: any = {};
		let err = new Error();
		let errorToSend = Boom.boomify(err, { statusCode: error.statusCode });
		errorToSend.statusCode = error.statusCode;
		errorToSend.output.statusCode = error.statusCode;
		errorToSend.output.payload = {
			...error
		};
		self = errorToSend;
		return self;
	}
}
