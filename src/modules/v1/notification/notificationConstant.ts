"use strict";

import * as config from "../../../config";

export const MESSAGES = {
	SUCCESS: {
		NOTIFICATION_SENT: (data) => {
			return {
				"statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Notification sent successfully.",
				"type": "NOTIFICATION_SENT",
				"data": data
			};
		},
		NOTIFICATION_LIST: (data) => {
			return {
				"statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Notification list get successfully.",
				"type": "NOTIFICATION_LIST",
				"data": data
			};
		},
		NOTIFICATION_DELETED: (data) => {
			return {
				"statusCode": config.CONSTANT.HTTP_STATUS_CODE.OK,
				"message": "Notification deleted successfully.",
				"type": "NOTIFICATION_DELETED",
				"data": data
			};
		}
	}
};