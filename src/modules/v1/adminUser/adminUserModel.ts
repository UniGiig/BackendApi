"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";
import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config";

let Schema = mongoose.Schema;

export interface IRole extends mongoose.Document {
	bonus: number;
	orders: number;
	customer: number;
	product: number;
	refund: number;
	offers: number;
}

export interface IAdmin extends mongoose.Document {
	name: string;
	email: string;
	salt: string;
	hash: string;
	id: string;
	adminType: string;
	forgotToken: string;
	profilePicture: string;
	permission: string[];
	roles: IRole;
	otp: string;
	status: string;
	created: number;
	adminId?: string;
}

const roleSchema = new Schema({
	bonus: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
	orders: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
	customer: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
	product: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
	refund: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
	offers: { type: Number, enum: [config.CONSTANT.SUB_ADMIN_ROLE.NONE, config.CONSTANT.SUB_ADMIN_ROLE.VIEW, config.CONSTANT.SUB_ADMIN_ROLE.MODIFY] },
}, {
	_id: false
});

let adminSchema = new Schema({
	name: { type: String, trim: true, required: true },
	email: { type: String, trim: true, index: true, lowercase: true, required: true },
	salt: { type: String, required: false },
	hash: { type: String, required: false },
	id: { type: String, lowercase: true, required: false },
	entityId: { type: mongoose.Schema.Types.ObjectId, required: false, index: true },
	roles: roleSchema,
	jobRole: { type: String },
	adminType: {
		type: String,
		enum: Object.values(config.CONSTANT.ADMIN_TYPE),
		default: ""
	},
	adminLevel: {
		type: String,
		enum: [
			config.CONSTANT.ACCOUNT_LEVEL.ADMIN,
			config.CONSTANT.ACCOUNT_LEVEL.SUB,
		],
		default: config.CONSTANT.ACCOUNT_LEVEL.ADMIN
	},
	forgotToken: { type: String },
	profilePicture: { type: String },
	otp: { type: String },
	otpCreated: { type: Number, required: false },
	otpVerifiedtime: { type: Number, required: false },
	isReportVerified: { type: Boolean },
	userToken : { type: String },
	isForgotPassword: { type: Boolean, default: false },
	permission: [{
		type: String,
		default: [],
		enum: [
			"view_user", "send_notification_user", "block_user", "delete_user", "import_user",
			"view_content", "add_content", "delete_content", "edit_content",
			"view_notification", "add_notification", "delete_notification", "edit_notification",
			"view_version", "add_version", "delete_version", "edit_version"
		]
	}],
	adminId: { type: mongoose.Schema.Types.ObjectId , required: false },
	status: {
		type: String,
		enum: [
			config.CONSTANT.STATUS.ACTIVE,
			config.CONSTANT.STATUS.INACTIVE,
			config.CONSTANT.STATUS.DELETED
		],
		default: config.CONSTANT.STATUS.ACTIVE
	},
	created: { type: Number }
}, {
	versionKey: false,
	timestamps: true,
});

adminSchema.set("toObject", {
	virtuals: true
});


adminSchema.methods.toJSON = function () {
	let object = appUtils.clean(this.toObject());
	return object;
};

// Export admin
export let admins: Model<IAdmin> = mongoose.model<IAdmin>(config.CONSTANT.DB_MODEL_REF.ADMIN, adminSchema);