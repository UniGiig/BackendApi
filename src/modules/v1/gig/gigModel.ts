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

export enum Requirement {

}

export enum Status {
	Scheduled,
	Past
}

export interface IGig extends mongoose.Document {
	_id: string;
	userId: string;
	title: string;
	description: string;
	category: string;
	
	address: string;
	
	requirement: Requirement;
	price: number;
	isNegotiable: boolean;
	isShowMobileNo: boolean;
	isShowLocation: boolean;
	location: string;
	comment: string;
	
	appliedUsers: number;
	viewedUsers: number;
	
	status: Status;
	createdAt: Date;
	updatedAt: Date;
}

const gigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	// userId: { type: mongoose.Schema.Types.ObjectId, required: true },
	title: { type: String, required: true},
	description: { type: String, required: true},
	category: { type: String, required: true},

	address: { type: String, required: true},
	
	requirement: { type: Number, required: true},
	price: { type: Number, required: true},
	isNegotiable: { type: Boolean, required: true},
	isShowMobileNo: { type: Boolean, required: true},
	isShowLocation: { type: Boolean, required: true},
	location: { type: String, required: true},
	comment: { type: String, required: true},
	
	appliedUsers: { type: Number, default: 0},
	viewedUsers: { type: Number, default: 0},
	
	status: { type: Number, required: false}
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