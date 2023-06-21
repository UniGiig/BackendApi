"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationDao = exports.NotificationDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
class NotificationDao extends BaseDao_1.BaseDao {
    /**
     * @function addNotification
     */
    async addNotification(params) {
        params.created = Date.now();
        if (params.senderId === "") {
            delete params.senderId;
        }
        return await this.save("notifications", params);
    }
    async addBulkNotification(params) {
        params.created = Date.now();
        if (params.senderId === "") {
            delete params.senderId;
        }
        return await this.save("bulk_notifications", params);
    }
    /**
     * @function notificationList
     */
    async notificationList(params, tokenData) {
        let aggPipe = [];
        let match = {};
        match["receiverId"] = new mongoose.Types.ObjectId(tokenData.userId);
        match["userType"] = config.CONSTANT.ACCOUNT_LEVEL.USER;
        match["status"] = config.CONSTANT.STATUS.ACTIVE;
        aggPipe.push({ $match: match });
        aggPipe.push({ $sort: { created: -1 } });
        return await this.paginateWithNextHit("notifications", aggPipe, params.limit, params.pageNo);
    }
    /**
     * @function unreadUserNotificationCount
     */
    async unreadUserNotificationCount(userId) {
        let query = {};
        query.receiverId = new mongoose.Types.ObjectId(userId);
        query.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
        query.isRead = false;
        query.status = config.CONSTANT.STATUS.ACTIVE;
        return await this.countDocuments("notifications", query);
    }
    /**
     * @function unreadUserNotificationCount
     */
    async unreadAdminNotificationCount() {
        let query = {};
        query.userType = config.CONSTANT.ACCOUNT_LEVEL.ADMIN;
        query.isRead = false;
        query.status = config.CONSTANT.STATUS.ACTIVE;
        return await this.countDocuments("notifications", query);
    }
    /**
     * @function readUserNotification
     */
    async readUserNotification(params, tokenData) {
        const query = {};
        const update = {};
        query._id = new mongoose.Types.ObjectId(params.notificationId);
        update.isRead = params.isRead;
        return await this.updateOne("notifications", query, update, {});
    }
    /**
     * @function deleteUserNotification
     */
    async deleteUserNotification(params, tokenData) {
        const query = {};
        const update = {};
        query._id = new mongoose.Types.ObjectId(params.notificationId);
        update.status = config.CONSTANT.STATUS.DELETED;
        return await this.updateOne("notifications", query, update, {});
    }
    /**
     * @function deleteUserAllNotification
     */
    async deleteUserAllNotification(params, tokenData) {
        const query = {};
        const update = {};
        query.receiverId = tokenData.userId;
        query.status = config.CONSTANT.STATUS.ACTIVE;
        update.status = config.CONSTANT.STATUS.DELETED;
        return await this.updateMany("notifications", query, update, {});
    }
    // End user notification
    /**
     * @function hawkerNotificationList
     */
    async hawkerNotificationList(params, tokenData) {
        let aggPipe = [];
        let match = {};
        match["receiverId"] = new mongoose.Types.ObjectId(tokenData.userId);
        match["userType"] = config.CONSTANT.ACCOUNT_LEVEL.USER;
        match["status"] = config.CONSTANT.STATUS.ACTIVE;
        aggPipe.push({ $match: match });
        aggPipe.push({ $sort: { created: -1 } });
        return await this.paginateWithNextHit("notifications", aggPipe, params.limit, params.pageNo);
    }
    /**
     * @function hawkerNotificationList
     */
    async unreadHawkerNotificationCount(userId) {
        let query = {};
        query.receiverId = new mongoose.Types.ObjectId(userId);
        query.userType = config.CONSTANT.ACCOUNT_LEVEL.USER;
        query.isRead = false;
        query.status = config.CONSTANT.STATUS.ACTIVE;
        return await this.countDocuments("notifications", query);
    }
    /**
     * @function readHawkerNotification
     */
    async readHawkerNotification(params, tokenData) {
        const query = {};
        const update = {};
        query._id = new mongoose.Types.ObjectId(params.notificationId);
        update.isRead = params.isRead;
        return await this.updateOne("notifications", query, update, {});
    }
    /**
     * @function deleteHawkerNotification
     */
    async deleteHawkerNotification(params, tokenData) {
        const query = {};
        const update = {};
        query._id = new mongoose.Types.ObjectId(params.notificationId);
        update.status = config.CONSTANT.STATUS.DELETED;
        return await this.updateOne("notifications", query, update, {});
    }
    /**
     * @function deleteHawkerNotification
     */
    async deleteHawkerAllNotification(params, tokenData) {
        const query = {};
        const update = {};
        query.receiverId = tokenData.userId;
        query.status = config.CONSTANT.STATUS.ACTIVE;
        update.status = config.CONSTANT.STATUS.DELETED;
        return await this.updateMany("notifications", query, update, {});
    }
}
exports.NotificationDao = NotificationDao;
exports.notificationDao = new NotificationDao();
//# sourceMappingURL=NotificationDao.js.map