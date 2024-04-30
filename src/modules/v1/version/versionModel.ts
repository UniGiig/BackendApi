"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface IVersion extends mongoose.Document {
	_id: string;
	version: string;
	appType: string;
	isForceUpdate: boolean;

	updatedAt: Date;
	createdAt: Date;
}

const versionSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	version: { type: String, default: "1.0.0" },
	deviceType: {
		type: String,
		enum: [
			config.CONSTANT.DEVICE_TYPE.IOS,
			config.CONSTANT.DEVICE_TYPE.ANDROID
		],
		default: config.CONSTANT.DEVICE_TYPE.IOS
	},
	isForceUpdate: { type: Boolean, default: false },
	status: {
		type: String,
		enum: [
			config.CONSTANT.STATUS.ACTIVE,
			config.CONSTANT.STATUS.INACTIVE,
			config.CONSTANT.STATUS.DELETED
		],
		default: config.CONSTANT.STATUS.ACTIVE
	}
}, {
	versionKey: false,
	timestamps: true
});

versionSchema.set("toObject", {
	virtuals: true
});

versionSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let versions: Model<IVersion> = mongoose.model<IVersion>(config.CONSTANT.DB_MODEL_REF.VERSION, versionSchema);
