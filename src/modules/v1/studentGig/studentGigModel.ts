"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";
import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface IStudentGig extends mongoose.Document {
	_id: string;

	userId: string;
	gigId: string;
	whyHireMe: string;

	status: string;
	chatStatus: string;
	
	createdAt: Date;
	updatedAt: Date;
}

const studentGigSchema = new Schema({
	_id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },

	userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
	gigId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },
	whyHireMe: { type: String, default: ""},

	status: { type: String, enum: Object.values(config.CONSTANT.GIG_STATUS), default: config.CONSTANT.GIG_STATUS.INTERESTED },
	chatStatus: { type: String, enum: Object.values(config.CONSTANT.GIG_CHAT_STATUS), default: config.CONSTANT.GIG_CHAT_STATUS.NO_COMMUNICATION }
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