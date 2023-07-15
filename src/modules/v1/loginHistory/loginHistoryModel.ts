"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import { CONSTANT } from "../../../config/constant";

let Schema = mongoose.Schema;

export interface ILoginHistory extends mongoose.Document {
	userId: mongoose.Schema.Types.ObjectId;
	salt: string;
	isLogin: boolean;
	lastLogin: number;
	deviceId: string;
	remoteAddress: string;
	platform: string;
	deviceToken: string;
	refreshToken: string;
	arn: string;
	created: number;
}

let loginHistorySchema = new Schema({
	userId: {
		type: mongoose.Schema.Types.ObjectId,
		required: true,
		ref: CONSTANT.DB_MODEL_REF.USERS
	},
	salt: { type: String }, // combination of userId.timestamp.deviceId
	isLogin: { type: Boolean, default: false },
	lastLogin: { type: Number },
	deviceId: { type: String },
	remoteAddress: { type: String },
	platform: {
		type: String,
		required: true,
		enum: [
			CONSTANT.DEVICE_TYPE.ANDROID,
			CONSTANT.DEVICE_TYPE.IOS,
			CONSTANT.DEVICE_TYPE.WEB
		]
	},
	deviceToken: { type: String, index: true },
	refreshToken: { type: String, index: true },
	arn: { type: String },
	created: { type: Number }
}, {
	versionKey: false,
	timestamps: true
});

loginHistorySchema.set("toObject", {
	virtuals: true
});

loginHistorySchema.methods.toJSON = function () {
	let object = appUtils.clean(this.toObject());
	return object;
};

// to set findAndModify false
// mongoose.set("useFindAndModify", false);

/**
 * @description it is not in camelCase b/c mongoose gives that same as of our collections names
 */
export let login_histories: Model<ILoginHistory> = mongoose.model<ILoginHistory>(CONSTANT.DB_MODEL_REF.LOGIN_HISTORY, loginHistorySchema);