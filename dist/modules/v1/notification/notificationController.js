"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationController = exports.NotificationController = void 0;
const notificationConstant = require("./notificationConstant");
const NotificationDao_1 = require("./NotificationDao");
const config = require("./../../../config");
class NotificationController {
    /**
     * @function notificationList
     */
    async notificationList(params, tokenData) {
        try {
            const step1 = await NotificationDao_1.notificationDao.notificationList(params, tokenData);
            const notificationUnreadCount = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData.userId);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "notificationList": step1, "notificationUnreadCount": notificationUnreadCount });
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
            await NotificationDao_1.notificationDao.readUserNotification(params, tokenData);
            const notificationUnreadCount = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData.userId);
            return config.MESSAGES.SUCCESS.DEFAULT({ "notificationUnreadCount": notificationUnreadCount });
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
            const notificationUnreadCount = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData.userId);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({ "notificationUnreadCount": notificationUnreadCount });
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
            const notificationUnreadCount = await NotificationDao_1.notificationDao.unreadUserNotificationCount(tokenData.userId);
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_DELETED({ "notificationUnreadCount": notificationUnreadCount });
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
            const notificationUnreadCount = await NotificationDao_1.notificationDao.unreadAdminNotificationCount();
            return notificationConstant.MESSAGES.SUCCESS.NOTIFICATION_LIST({ "notificationUnreadCount": notificationUnreadCount });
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