"use strict";

// import * as bcrypt from "bcrypt";
import * as mongoose from "mongoose";
import { Model } from "mongoose";

import * as appUtils from "../../../utils/appUtils";
import * as config from "../../../config/index";

let Schema = mongoose.Schema;

export interface ICategory extends mongoose.Document {
	_id: string;

    photoURL: string;
    title: string;
    description?: string;
}

const categorySchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },

    photoURL: String,
    title: {type: String, unique: true},
    description: {type: String, default: null},

}, {
	versionKey: false,
	timestamps: true
});

categorySchema.set("toObject", {
	virtuals: true
});

categorySchema.methods.toJSON = function () {
	let object = appUtils.smallClean(this.toObject());
	return object;
};

export let categories: Model<ICategory> = mongoose.model<ICategory>(config.CONSTANT.DB_MODEL_REF.CATEGORIES, categorySchema);