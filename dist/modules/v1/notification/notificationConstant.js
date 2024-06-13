"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MESSAGES = void 0;
const config = require("../../../config");
exports.MESSAGES = {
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
//# sourceMappingURL=notificationConstant.js.map