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
    // 	default: ""
    // },
    notificationType: {
        type: String,
        enum: Object.values(config.CONSTANT.NOTIFICATIONS),
        required: true
    },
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