"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";
import { UserRequest } from "../../../interface";
import { IUser } from "../models";
// import { Elasticsearch } from "../../../lib/elasticsearch";

// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;

export enum GigStatus {
	Scheduled="scheduled",
	Pending="pending",
	Past="past",
	Canceled="canceled",
	Unlist="unlist"
}

export enum RecurringType {
	Onetime="onetime",
	Daily="daily",
	Monthly="monthly",
	Weekly="weekly"
};

export interface IGig extends mongoose.Document {
	_id: string;
	userId: string;

	title: string;
	description: string;
	category: string;
	isVirtual:boolean;
	isInPerson:boolean;
	address: string;

	price: number;
	isPriceNegotiable: boolean

	isShowMobileNo: boolean;
	isShowLocation: boolean;

	comment?: string;
	
	dateTime: Date
	endDateTime: Date;
    isDateTimeFlexible: boolean;

	appliedUsers: number;
	viewedUsers: number;
	
	status: GigStatus;
	recurringType: RecurringType;
	createdAt: Date;
	updatedAt: Date;
}

const gigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },

	title: { type: String, required: true},
	description: { type: String, required: false, default: ''},
	category: { type: String, required: true},

	address: { type: String, default: ""},
	isVirtual: { type: Boolean, required: true},
	isInPerson: { type: Boolean, required: true},

	reason: { type: String, default: "" },
	
	price: { type: Number, required: true},
	isPriceNegotiable: { type: Boolean, required: true, default: false},

	isShowMobileNo: { type: Boolean, required: true},
	isShowLocation: { type: Boolean, required: true},

	comment: { type: String, required: false, default: ''},

	gigId: { type: mongoose.Schema.Types.ObjectId },
	
	dateTime: { type: Date, required: true },
	endDateTime: { type: Date, required: true },
	isDateTimeFlexible: { type: Boolean, required: true, default: true },
	isEndDate: { type: Boolean, default: false },

	duration: { type: String, default: "" },
	
	appliedUsers: { type: Number, default: 0},
	viewedUsers: { type: Number, default: 0},
	
	status: { type: String, enum: Object.values(config.CONSTANT.GIG_STATUS), default: config.CONSTANT.GIG_STATUS.ACTIVE },
	recurringType: { type: String, enum: Object.values(config.CONSTANT.RECURRING_TYPE), default: '' }

}, {
	versionKey: false,
	timestamps: true
});

gigSchema.set("toObject", {
	virtuals: true
});

gigSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let gigs: Model<IGig> = mongoose.model<IGig>(config.CONSTANT.DB_MODEL_REF.GIGS, gigSchema);
