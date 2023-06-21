"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";
import { UserRequest } from "../../../interface";
// import { Elasticsearch } from "../../../lib/elasticsearch";

// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;

export interface IUser extends mongoose.Document {
	sno: string;
	facebookId: string;
	isFacebookLogin: boolean;
	googleId: string;
	isGoogleLogin: boolean;
	appleId: string;
	isAppleLogin: boolean;
	name: string;
	email: string;
	countryCode: string;
	mobileNo: string;
	isMobileVerified: string;
	isEmailVerified: string;
	fullMobileNo: string;
	salt: string;
	hash: string;
	// avgRating: number;
	isPushNotification: boolean;
	isForgotPassword: string;
	profilePicture: string;
	addresses: UserRequest.AddAddress;


	status: string;
	// wallet: number;
	created: number;
}

const userSchema = new Schema({
	sno: { type: String, required: false },
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	facebookId: { type: String, trim: true, index: true },
	isFacebookLogin: { type: Boolean, default: false },
	googleId: { type: String, trim: true, index: true },
	isGoogleLogin: { type: Boolean, default: false },
	appleId: { type: String, trim: true, index: true },
	isAppleLogin: { type: Boolean, default: false },
	name: { type: String, trim: true, index: true, required: false, default: "User" },
	email: { type: String, trim: true, index: true, lowercase: true, default: "" },
	countryCode: { type: String, trim: true, index: true, default: "" },
	mobileNo: { type: String, trim: true, index: true, default: "" },
	isMobileVerified: { type: Boolean, default: false },
	isEmailVerified: { type: Boolean, default: false },
	fullMobileNo: { type: String, trim: true, index: true, default: "" },
	salt: { type: String, required: false },
	hash: { type: String, required: false },
	isForgotPassword: { type: Boolean, default: false },
	otp: { type: String, required: false },
	otpCreated: { type: Number, required: false },

	profilePicture: { type: String, default: "" },
	
	action: {
		actionId: { type: String, default: "" },
		actionType: { type: String, default: "" },
		isActionVerified: { type: Boolean, default: false },
	},

	status: {
		type: String,
		enum: [
			config.CONSTANT.STATUS.ACTIVE,
			config.CONSTANT.STATUS.PENDING,
			config.CONSTANT.STATUS.INACTIVE,
			config.CONSTANT.STATUS.DELETED
		],
		default: config.CONSTANT.STATUS.PENDING
	},
	// wallet: { type: Number, default: 0 },
	created: { type: Number }
}, {
	versionKey: false,
	timestamps: true
});

userSchema.set("toObject", {
	virtuals: true
});

userSchema.methods.toJSON = function () {
	let object = appUtils.clean(this.toObject());
	return object;
};

export let users: Model<IUser> = mongoose.model<IUser>(config.CONSTANT.DB_MODEL_REF.USERS, userSchema);