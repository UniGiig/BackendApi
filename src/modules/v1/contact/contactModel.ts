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

export interface IContact extends mongoose.Document {
	_id: string;

	name: string;
	email: string;
	message: string;
	
	status: string;
	createdAt: Date;
	updatedAt: Date;
}

const contactSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },

	name: { type: String, default: ''},
	email: { type: String, default: ''},
	message: { type: String, default: ''},
	
	status: { type: String, enum: Object.values(config.CONSTANT.STATUS), default: config.CONSTANT.STATUS.ACTIVE }

}, {
	versionKey: false,
	timestamps: true
});

contactSchema.set("toObject", {
	virtuals: true
});

contactSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let contacts: Model<IContact> = mongoose.model<IContact>(config.CONSTANT.DB_MODEL_REF.CONTACT, contactSchema);
