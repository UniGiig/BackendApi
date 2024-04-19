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

export interface IGigHistory extends mongoose.Document {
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
	endDateTime: Date;
    isDateTimeFlexible: boolean;

	appliedUsers: number;
	viewedUsers: number;
	
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

const gigHistorySchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	
	userId: { type: mongoose.Schema.Types.ObjectId, required: true },
	gigId: { type: mongoose.Schema.Types.ObjectId, required: true },

	title: { type: String, required: true},
	description: { type: String, required: false, default: ''},
	reason: { type: String, default: "" },
	
	category: { type: String, required: true},

	address: { type: String, default: ""},
	
	price: { type: Number, required: true},
	isPriceNegotiable: { type: Boolean, required: true, default: false},

	isShowMobileNo: { type: Boolean, required: true},
	isShowLocation: { type: Boolean, required: true},

	comment: { type: String, required: false, default: ''},

	dateTime: { type: Date, required: true },
	endDateTime: { type: Date, required: true },
	isDateTimeFlexible: { type: Boolean, required: true, default: true },

	recurringType: { type: String, enum: Object.values(config.CONSTANT.RECURRING_TYPE), default: '' },
	
	action: { type: String, default: "" },
	status: { type: String, enum: Object.values(config.CONSTANT.GIG_STATUS), default: config.CONSTANT.GIG_STATUS.PENDING }
}, {
	versionKey: false,
	timestamps: true
});

gigHistorySchema.set("toObject", {
	virtuals: true
});

gigHistorySchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let gigHistories: Model<IGigHistory> = mongoose.model<IGigHistory>(config.CONSTANT.DB_MODEL_REF.GIG_HISTORY, gigHistorySchema);
