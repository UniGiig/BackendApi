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
	userId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },
	clientId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },
	gigId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },

	clientRating: { type: String, trim: true, default: "" },
	clientReview: { type: String, default: "" },

	userRating: { type: String, trim: true, default: "" },
	userReview: { type: String, default: "" },

	status: {
		type: String,
		enum: [
			config.CONSTANT.STATUS.ACTIVE,
			config.CONSTANT.STATUS.PENDING,
			config.CONSTANT.STATUS.INACTIVE,
			config.CONSTANT.STATUS.DELETED
		],
		default: config.CONSTANT.STATUS.ACTIVE
	}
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
