"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";
import { GigStatus } from "../models";

let Schema = mongoose.Schema;

export interface ISavedGig extends mongoose.Document {
	_id: string;
	gigId: string
	userId: string;

	status: GigStatus;
}

const savedGigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },

	gigId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },
	userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },

	// This default should not be met; it should be manually set. 
	// However, most users will save while looking for a gig, or reviewing their own.
	status: { type: Number, required: true, default: GigStatus.Pending}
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