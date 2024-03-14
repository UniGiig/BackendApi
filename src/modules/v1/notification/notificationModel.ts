"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config";

let Schema = mongoose.Schema;

export interface INotification extends mongoose.Document {
	senderId: mongoose.Schema.Types.ObjectId;
	receiverId: mongoose.Schema.Types.ObjectId;
	title: string;
	message: string;
	userType: string;
	notificationType: string;
	type: string;
	isRead: boolean;
	created: number;
}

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
	userType:  {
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
	notificationType:  {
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
export let notifications: Model<INotification> = mongoose.model<INotification>(config.CONSTANT.DB_MODEL_REF.NOTIFICATION, notificationSchema);