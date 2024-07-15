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

export enum UserType {
	client,
	student,
}

export interface IUser extends mongoose.Document {
	firstName?: string;
	lastName?: string;
	address?: string;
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
	linkedInURL: string;

	averageRating: number;
	numOfReviews: number;

	isMobileVerified: boolean;
	isEmailVerified: boolean;

	userType: UserType
	zipcode?: string;
	isPushNotification: boolean;
	pushNotificationKey?: string;
	profilePicture?: string;

	services: Array<mongoose.Schema.Types.ObjectId>;

	aboutYourSelf: string
	jobsCompleted: mongoose.Schema.Types.ObjectId[]
	jobsApplied: number,
	isProfileCompleted: boolean,
	otp?: string,
	otpCreated?: Date,
	status: string;
}

const userSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	firstName: { type: String, trim: true, index: true, default: "" },
	lastName: { type: String, trim: true, index: true, default: "" },
	address: { type: String, trim: true, default: "" },
	email: { type: String, trim: true, default: "" },
	// password: String,
	hash: { type: String, default: "" },

	otp: { type: String, default: "" },
	otpCreated: { type: Date, default: "" },

	countryCode: { type: String, default: "" },
	mobileNo: { type: String, default: "" },
	fullMobileNo: { type: String, default: "" },

	isMobileVerified: { type: Boolean, default: false },
	isEmailVerified: { type: Boolean, default: false },

	userType: {
		type: Number,
		enum: Object.values(config.CONSTANT.USER_TYPES),
		default: config.CONSTANT.USER_TYPES.student
	},
	zipcode: { type: String, trim: true, default: "" },
	isPushNotification: { type: Boolean, default: false },
	pushNotificationKey: { type: String, trim: true, default: "" },
	profilePicture: { type: String, trim: true, default: "" },

	facebookId: { type: String, trim: true, index: true },
	isFacebookLogin: { type: Boolean, default: false },
	googleId: { type: String, trim: true, index: true },
	isGoogleLogin: { type: Boolean, default: false },
	appleId: { type: String, trim: true, index: true },
	isAppleLogin: { type: Boolean, default: false },

	linkedInURL: { type: String }, 

	averageRating: { type: Number, default: 0 },
	numOfReviews: { type: Number, default: 0 },

	services: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},

	aboutYourSelf: { type: String, default: '' },
	jobsCompleted: { type: Array<mongoose.Schema.Types.ObjectId>, default: [] },
	jobsApplied: { type: Number, default: 0 },
	isProfileCompleted: { type: Boolean, default: false },
	// clientsContacted: { type: Array<mongoose.Schema.Types.ObjectId>, default: [] },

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