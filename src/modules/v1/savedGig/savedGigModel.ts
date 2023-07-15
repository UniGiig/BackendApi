"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface ISavedGig extends mongoose.Document {
	_id: string;
	userId: string;

	title: string;
	description: string;
	category: string;
	
	address: string;

	price: number;
	isPriceNegotiable: boolean

	isShowMobileNo: boolean;
	isShowLocation: boolean;

	comment?: string;
	
	dateTime: Date
    isDateTimeFlexible: boolean;

	appliedUsers: number;
	viewedUsers: number;
	
	createdAt: Date;
	updatedAt: Date;
}

const savedGigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },

	title: { type: String, required: true},
	description: { type: String, required: false, default: ''},
	category: { type: String, required: true},

	address: { type: String, required: true},
	
	price: { type: Number, required: true},
	isPriceNegotiable: { type: Boolean, required: true, default: false},

	isShowMobileNo: { type: Boolean, required: true},
	isShowLocation: { type: Boolean, required: true},

	comment: { type: String, required: false, default: ''},

	dateTime: { type: Date, required: true },
	isDateTimeFlexible: { type: Boolean, required: true, default: true },
	
	appliedUsers: { type: Number, default: 0},
	viewedUsers: { type: Number, default: 0},
	
	status: { type: Number, required: false}
}, {
	versionKey: false,
	timestamps: true
});

savedGigSchema.set("toObject", {
	virtuals: true
});

savedGigSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let savedGigs: Model<ISavedGig> = mongoose.model<ISavedGig>(config.CONSTANT.DB_MODEL_REF.SAVED_GIGS, savedGigSchema);