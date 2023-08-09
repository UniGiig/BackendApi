"use strict";

import * as config from "../../../config/constant";

export const MESSAGES = {
	ERROR: {
		
	},
	SUCCESS: {
		RESPONSE: (data) => {
			return {
				"statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Resonse get successfully.",
				"type": "RESPONSE",
				"data": data
			};
		}
	}
};