"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";
import { UserRequest } from "../../../interface";
import { IGig } from "../models";
// import { Elasticsearch } from "../../../lib/elasticsearch";

// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;

export enum UserType {
	client,
	student
}

export interface IUser extends mongoose.Document {
	firstName?: string;
	lastName?: string;
	email?: string;
	password?: string;

	countryCode?: string;
	mobileNo?: string;
	fullMobileNo?: string;

	facebookId?: string;
	isFacebookLogin: boolean;
	googleId?: string;
	isGoogleLogin: boolean;
	appleId?: string;
	isAppleLogin: boolean;

	isMobileVerified: boolean;
	isEmailVerified: boolean;

	userType: UserType
	zipcode?: number;
	isPushNotification: boolean;
	pushNotificationKey?: string;
	profilePicture?: string;

	services: Array<mongoose.Schema.Types.ObjectId>;

	aboutYourSelf: String
	jobsCompleted: mongoose.Schema.Types.ObjectId[]
	jobsApplied: mongoose.Schema.Types.ObjectId[],

	status: string;
}

const userSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	firstName: String,
	lastName: String,
	email: String,
	password: String,

	countryCode: String,
	mobileNo: String,
	fullMobileNo: String,

	isMobileVerified: {type: Boolean, default: false},
	isEmailVerified: {type: Boolean, default: false},

	userType: Number,
	zipcode: Number,
	isPushNotification: {type: Boolean, default: false},
	pushNotificationKey: String,
	profilePicture: String,

	facebookId: { type: String, trim: true, index: true },
	isFacebookLogin: { type: Boolean, default: false },
	googleId: { type: String, trim: true, index: true },
	isGoogleLogin: { type: Boolean, default: false },
	appleId: { type: String, trim: true, index: true },
	isAppleLogin: { type: Boolean, default: false },

	services: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},

	aboutYourSelf: {type: String, default: ''},
	jobsCompleted: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},
	jobsApplied: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},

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