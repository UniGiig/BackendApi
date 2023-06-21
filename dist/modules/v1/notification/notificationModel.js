"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifications = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
let Schema = mongoose.Schema;
/**
 * @description used to track the notification history
 */
let notificationSchema = new Schema({
    senderId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: config.CONSTANT.DB_MODEL_REF.USERS
    },
    receiverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: config.CONSTANT.DB_MODEL_REF.USERS
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
        type: String,
        enum: [
            config.CONSTANT.NOTIFICATION_TYPE.BULK_NOTIFICATION,
            config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE
        ],
        required: true
    },
    otherData: {
        type: Object,
        required: false
    },
    userType: {
        type: String,
        enum: [
            config.CONSTANT.ACCOUNT_LEVEL.USER,
            config.CONSTANT.ACCOUNT_LEVEL.ADMIN
        ],
        required: true
    },
    // notificationType:  {
    // 	type: String,
    // 	enum: [
    // 		config.CONSTANT.NOTIFICATIONS.HAWKER_REQUEST,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_CANCEL_BY_USER,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_CANCEL_BY_USER,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_HAWKER_RATE,
    // 		config.CONSTANT.NOTIFICATIONS.STOCK_UP_REQUEST_ACCEPTED,
    // 		config.CONSTANT.NOTIFICATIONS.STOCK_UP_REQUEST_REJECTED,
    // 		config.CONSTANT.NOTIFICATIONS.CART_ASSIGNED_TO_HAWKER,
    // 		config.CONSTANT.NOTIFICATIONS.BIKE_ASSIGNED_TO_HAWKER,
    // 		config.CONSTANT.NOTIFICATIONS.ONLINE_ORDER_ASSIGNED,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_CASH_PAYMENT,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_HAWKER_RATE,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_CANCEL_BY_STORE,
    // 		config.CONSTANT.NOTIFICATIONS.BIKE_UNASSIGNED_TO_HAWKER,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_ACCEPTED_BY_STORE,
    // 		config.CONSTANT.NOTIFICATIONS.SCHEDULED_ORDER_ASSIGNED,
    // 		// User notification type
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_ACCEPTED,
    // 		config.CONSTANT.NOTIFICATIONS.HAWKER_AT_DOORSTEP,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_CANCEL_BY_HAWKER,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_CANCEL_BY_HAWKER,
    // 		config.CONSTANT.NOTIFICATIONS.ORDER_DELIVERED,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_DELIVERED,
    // 		config.CONSTANT.NOTIFICATIONS.USER_MAKE_PAYMENT,
    // 		config.CONSTANT.NOTIFICATIONS.PRODUCT_RETURN_REQUEST,
    // 		config.CONSTANT.NOTIFICATIONS.DELIVERY_REMINDER,
    // 		config.CONSTANT.NOTIFICATIONS.REQUEST_AUTO_RECJECT,
    // 		config.CONSTANT.NOTIFICATIONS.ADMIN_PUSH,
    // 		config.CONSTANT.NOTIFICATIONS.RECEIVED_COUPON
    // 	],
    // 	required: true
    // },
    serviceId: { type: String, default: "" },
    isRead: { type: Boolean, default: false },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
notificationSchema.set("toObject", {
    virtuals: true
});
notificationSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export notification schema
exports.notifications = mongoose.model(config.CONSTANT.DB_MODEL_REF.NOTIFICATION, notificationSchema);
//# sourceMappingURL=notificationModel.js.map