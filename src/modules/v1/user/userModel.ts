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

	countryCode?: string;
	mobileNo?: string;
	fullMobileNo?: string;

	isMobileVerified: boolean;
	isEmailVerified: boolean;

	userType: UserType
	zipcode?: Number;
	isPushNotification?: boolean;
	profilePicture?: string;

	services: Array<mongoose.Schema.Types.ObjectId>;

	aboutYourSelf: String
	jobsCompleted: Array<mongoose.Schema.Types.ObjectId>
	jobsApplied: Array<mongoose.Schema.Types.ObjectId>
}

const userSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	firstName: String,
	lastName: String,
	email: String,

	countryCode: String,
	mobileNo: String,
	fullMobileNo: String,

	isMobileVerified: {type: Boolean, default: false},
	isEmailVerified: {type: Boolean, default: false},

	userType: Number,
	zipcode: Number,
	isPushNotification: Boolean,
	profilePicture: String,

	services: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},

	aboutYourSelf: String,
	jobsCompleted: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},
	jobsApplied: {type: Array<mongoose.Schema.Types.ObjectId>, default: []},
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