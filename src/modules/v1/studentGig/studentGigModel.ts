"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";
import { GigStatus, IGig, IUser } from "../models";

let Schema = mongoose.Schema;

export interface IStudentGig extends mongoose.Document {
	_id: string;

	userId: string | IUser;
	gigId: string | IGig;

	status: GigStatus
	
	createdAt: Date;
	updatedAt: Date;
}

const studentGigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },

	userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
	gigId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },

	status: { type: String, required: true, default: GigStatus.Pending }
}, {
	versionKey: false,
	timestamps: true
});

studentGigSchema.set("toObject", {
	virtuals: true
});

studentGigSchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let studentGigs: Model<IStudentGig> = mongoose.model<IStudentGig>(config.CONSTANT.DB_MODEL_REF.STUDENT_GIGS, studentGigSchema);