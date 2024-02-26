import { CONSTANT } from './constant';

export const MESSAGES = {
	ERROR: {
		USER_NOT_REGISTERED_SOCIAL: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNREGISTERED,
			"message": "User not registered.",
			"type": "USER_NOT_REGISTERED_SOCIAL"
		},
		UNAUTHORIZED_ACCESS: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "You are not authorized to perform this action.",
			"type": "UNAUTHORIZED_ACCESS"
		},
		INTERNAL_SERVER_ERROR: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR,
			"message": "Please try after some time.",
			"type": "INTERNAL_SERVER_ERROR"
		},
		INVALID_TOKEN: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Token is invalid.",
			"type": "INVALID_TOKEN"
		},
		TOKEN_EXPIRED: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Token has been expired.",
			"type": "TOKEN_EXPIRED"
		},
		TOKEN_GENERATE_ERROR: (error) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
				"message": `${error}.`,
				"type": "TOKEN_GENERATE_ERROR"
			};
		},
		EMAIL_NOT_REGISTERED: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			"message": "Please register your email address.",
			"type": "EMAIL_NOT_REGISTERED"
		},
		BLOCKED: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Your account have been blocked by admin.",
			"type": "USER_BLOCKED"
		},
		DELETED: {
			statusCode: CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Your account have been blocked by admin.",
			type: "DELETED"
		},
		INCORRECT_PASSWORD: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
			"message": "Authentication failed, wrong password.",
			"type": "INCORRECT_PASSWORD"
		},
		OTP_NOT_VERIFIED: (data: any) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
				"message": "Please verify your number.",
				"type": "OTP_NOT_VERIFIED",
				"data": data
			};
		},
		USER_NOT_FOUND: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNREGISTERED,
			"message": "User not found.",
			"type": "USER_NOT_FOUND"
		},
		ACCESS_DENIED: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
			"message": "Access denied.",
			"type": "ACCESS_DENIED"
		},
		INVALID_MOBILE_NUMBER: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Please enter valid mobile number.",
			"type": "INVALID_MOBILE_NUMBER"
		},
		BLOCKED_MOBILE: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Action blocked for illegal use of services.",
			"type": "BLOCKED_MOBILE"
		},
		SESSION_EXPIRED: {
			"statusCode": CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			"message": "Your login session has been expired.",
			"type": "SESSION_EXPIRED"
		},
		FIELD_REQUIRED: (value) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
				"message": value + " is required.",
				"type": "FIELD_REQUIRED"
			};
		},

		FIELD_VALIDATION_FAILED: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "We could not process your request, please try after some time",
			'type': 'FIELD_VALIDATION_FAILED'
		},
	
		SESSION_INVALID: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			'message': "Invalid session token provided",
			'type': 'SESSION_INVALID'
		},
		INVALID_SESSION_TOKEN: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			'message': "Please provide valid session token",
			'type': 'INVALID_SESSION_TOKEN'
		},
		SESSION_TOKEN_NOT_PROVIDED: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			'message': "Session token  was not provided",
			'type': 'SESSION_TOKEN_NOT_PROVIDED'
		},
		ACCOUNT_BLOCKED: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			'message': "Account is blocked, Please contact to admin",
			'type': 'ACCOUNT_BLOCKED'
		},
		ACCOUNT_DELETED: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.UNAUTHORIZED,
			'message': "Account is deleted, Please contact to admin",
			'type': 'ACCOUNT_BLOCKED'
		},
		ACCOUNT_PENDING: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "Your account is still in pending state",
			'type': 'ACCOUNT_PENDING'
		},
		INVALID_USERTYPE: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "Invalid userType was privided",
			'type': 'INVALID_USERTYPE'
		},

		CARD_ALREADY_EXIST: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "Card already exist.",
			'type': 'PAYMENT'

		},

		INVALID_ROUTE: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.URL_NOT_FOUND,
			'message': "Invalid request provided.",
			'type': "INVALID_ROUTE"
		},
		INVALID_EMAIL: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "Email not registered with us",
			'type': 'INVALID_EMAIL'
		},
		INVALID_OTP: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "The entered otp is incorrect. Please enter the correct otp.",
			'type': 'INVALID_OTP'
		},
		EXPIRED: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
			'message': "Link expired",
			'type': 'EXPIRED'
		},
		SUBADMIN_AUTH_FORBID: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.ACCESS_FORBIDDEN,
			'message': "Forbidden access",
			'type': 'SUBADMIN_AUTH_FORBID'
		}
	},
	SUCCESS: {
		RESPONSE: (data) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Resonse get successfully.",
				"type": "RESPONSE",
				"data": data
			};
		},
		LOGIN_SUCCESS: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.OK,
			'message': "Logged in successfully",
			'type': 'LOGIN_SUCCESS'
		},
		SUCCESS: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.OK,
			'message': "Success",
			'type': 'SUCCESS'
		},
		CONTACT_US: (data) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.CREATED,
				"message": "Thank you for contacting us. We will be in touch with you soon.",
				"type": "CONTACT_US",
				"data": data
			};
		},
		RESET_PASSWORD_SUCCESS: {
			'statusCode': CONSTANT.HTTP_STATUS_CODE.OK,
			'message': "Successfully set password",
			'type': 'RESET_PASSWORD_SUCCESS'
		},
		CREATED_MODULE: (module: any) => {
			let body = {
				statusCode: 200,
				message: "Created",
				type: "CREATED_MODULE",
				pre: module
			};
			return body;
		},
		UPDATED_MODULE: (module: any) => {
			let body = {
				statusCode: 200,
				message: "Updated",
				type: "UPDATED_MODULE",
				pre: module
			};
			return body;
		},
		DEFAULT: (data) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Success",
				"type": "DEFAULT",
				"data": data
			};
		},
		DEFAULT_MESSAGE: (data, sucessType) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.OK,
				"message": `${sucessType} Successfully`,
				"type": "DEFAULT",
				"data": data
			};
		},
		REFRESH_TOKEN: (data) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Token refresh successfully",
				"type": "REFRESH_TOKEN",
				"data": data
			};
		},
		RESEND_EMAIL_SUCCESSFULLY: (data) => {
			return {
				"statusCode": CONSTANT.HTTP_STATUS_CODE.CREATED,
				"message": "Email resend successfully",
				"type": "RESEND_EMAIL_SUCCESSFULLY",
				"data": data
			};
		},
	}
};