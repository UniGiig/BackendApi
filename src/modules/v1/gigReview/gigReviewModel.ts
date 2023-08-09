"use strict";

import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface IGigReview extends mongoose.Document {
	userId?: string;
	clientId?: string;
	gigId?: string;
	rating?: string;
	review?: string;

	status: string;
}

const gigReviewSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
	userId: { type: String, trim: true, index: true, default: "" },
	clientId: { type: String, trim: true, index: true, default: "" },
	gigId: { type: String, trim: true, index: true, default: "" },

	rating: { type: String, trim: true, default: "" },
	review: { type: String, default: "" },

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

gigReviewSchema.set("toObject", {
	virtuals: true
});

gigReviewSchema.methods.toJSON = function () {
	let object = appUtils.clean(this.toObject());
	return object;
};

export let gigReviews: Model<IGigReview> = mongoose.model<IGigReview>(config.CONSTANT.DB_MODEL_REF.GIG_REVIEW, gigReviewSchema);