"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface IReview extends mongoose.Document {
	_id: string;
	userId: string;
	clientId: string;
	gigId: string;

	rating: number;
	review: string;

	updatedAt: Date;
	createdAt: Date;
}

const reviewGigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
	clientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
	gigId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },

	rating: { type: Number, min: 0, max: 5, required: true },
	review: { type: String, default: "" }
}, {
	versionKey: false,
	timestamps: true
});

reviewGigSchema.set("toObject", {
	virtuals: true
});

reviewGigSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let reviewGigs: Model<IReview> = mongoose.model<IReview>(config.CONSTANT.DB_MODEL_REF.REVIEW_GIGS, reviewGigSchema);
