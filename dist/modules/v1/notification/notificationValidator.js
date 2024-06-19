"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateChatPush = exports.validateReadNotification = exports.validateNotificationList = void 0;
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const validateNotificationList = (0, celebrate_1.celebrate)({
    query: {
        pageNo: celebrate_1.Joi.number().default(1).optional().description("Page no"),
        limit: celebrate_1.Joi.number().default(20).optional().description("limit")
    }
});
exports.validateNotificationList = validateNotificationList;
const validateReadNotification = (0, celebrate_1.celebrate)({
    body: {
        notificationId: celebrate_1.Joi.string()
            .trim()
            .regex(constant_1.CONSTANT.REGEX.MONGO_ID)
            .required().error((errors) => {
            errors.forEach(err => {
                switch (err.type) {
                    case "string.regex.base":
                        err.message = constant_1.CONSTANT.VALIDATION_MESSAGE.notificationId["pattern"];
                        break;
                    case "any.empty":
                        err.message = constant_1.CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
                        break;
                    case "any.required":
                        err.message = constant_1.CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
                        break;
                    default:
                        break;
                }
            });
            return errors;
        }),
        isRead: celebrate_1.Joi.boolean().default(true).optional()
    }
});
exports.validateReadNotification = validateReadNotification;
const validateChatPush = (0, celebrate_1.celebrate)({
    body: {
        senderId: celebrate_1.Joi.string().required(),
        receiverId: celebrate_1.Joi.string().required(),
        title: celebrate_1.Joi.string().required(),
        message: celebrate_1.Joi.string().required(),
        notificationType: celebrate_1.Joi.string().required(),
        theadId: celebrate_1.Joi.string().optional(),
        isClient: celebrate_1.Joi.string().optional(),
        otherData: celebrate_1.Joi.object().required()
    }
});
exports.validateChatPush = validateChatPush;
//# sourceMappingURL=notificationValidator.js.map