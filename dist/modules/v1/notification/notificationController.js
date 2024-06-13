"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationController = exports.NotificationController = void 0;
const notificationConstant = require("./notificationConstant");
const NotificationDao_1 = require("./NotificationDao");
const config = require("./../../../config");
const push = require("../../../utils/notificationManager");
class NotificationController {
    /**
     * @function notificationList
     */
    async notificationList(params, tokenData) {
        try {
            const step1 = await NotificationDao_1.notificationDao.notificationList(params, tokenData);
            const unreadNotifications = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData._id);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "notificationList": step1, "unreadNotifications": unreadNotifications });
        }
        catch (error) {
            throw error;
        }
    }
    ;
    /**
     * @function hawkerReadNotification
     */
    async userReadNotification(params, tokenData) {
        try {
            const notification = await NotificationDao_1.notificationDao.readUserNotification(params, tokenData);
            const unreadNotifications = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData._id);
            return config.MESSAGES.SUCCESS.DEFAULT({ "notification": notification, "unreadNotifications": unreadNotifications });
        }
        catch (error) {
            throw error;
        }
    }
    ;
    /**
     * @function deleteHawkerNotification
     */
    async deleteUserNotification(params, tokenData) {
        try {
            await NotificationDao_1.notificationDao.deleteUserNotification(params, tokenData);
            const unreadNotifications = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData._id);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({ "unreadNotifications": unreadNotifications });
        }
        catch (error) {
            throw error;
        }
    }
    ;
    /**
     * @function deleteHawkerNotifications
     */
    async deleteUserNotifications(params, tokenData) {
        try {
            await NotificationDao_1.notificationDao.deleteUserAllNotification(params, tokenData);
            const unreadNotifications = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData._id);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({ "unreadNotifications": unreadNotifications });
        }
        catch (error) {
            throw error;
        }
    }
    ;
    /**
     * @function deleteHawkerNotifications
     */
    async adminNotificationCount(params, tokenData) {
        try {
            const unreadNotifications = await NotificationDao_1.notificationDao.unreadAdminNotificationCount();
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "unreadNotifications": unreadNotifications });
        }
        catch (error) {
            throw error;
        }
    }
    ;
    async sendPushNotification(params) {
        try {
            delete params.userData;
            params.type = config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE;
            params.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
            ;
            push.sendUserRequestPush(params);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_SENT({});
        }
        catch (error) {
            throw error;
        }
    }
    ;
}
exports.NotificationController = NotificationController;
exports.notificationController = new NotificationController();
//# sourceMappingURL=notificationController.js.map