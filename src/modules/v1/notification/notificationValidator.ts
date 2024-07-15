"use strict";

import { CONSTANT } from '../../../config/constant';
import { celebrate, Joi, errors, Segments } from 'celebrate';
import { fieldsValidator } from "../../../utils";

const validateNotificationList = celebrate({
    query: {
		pageNo: Joi.number().default(1).optional().description("Page no"),
		limit: Joi.number().default(20).optional().description("limit")
	}
});

const validateReadNotification = celebrate({
    body: {
	notificationId: Joi.string()
	.trim()
	.regex(CONSTANT.REGEX.MONGO_ID)
	.required().error((errors: any) => {
		errors.forEach(err => {
			switch (err.type) {
				case "string.regex.base":
					err.message = CONSTANT.VALIDATION_MESSAGE.notificationId["pattern"];
					break;
				case "any.empty":
					err.message = CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
					break;
				case "any.required":
					err.message = CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
					break;
				default:
					break;
			}
		});
		return errors;
	}),
	isRead: Joi.boolean().default(true).optional()
	}
})

const validateChatPush = celebrate({
    body: {
		senderId: Joi.string().required(),
		receiverId: Joi.string().required(),
		title: Joi.string().required(),
		message: Joi.string().required(),
		notificationType: Joi.string().required(),
		theadId: Joi.string().optional(),
		isClient: Joi.string().optional(),
		otherData: Joi.object().required()
	}


	
})

export {
	validateNotificationList,
	validateReadNotification,
	validateChatPush
};