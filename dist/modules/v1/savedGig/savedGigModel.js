"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savedGigs = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { GigStatus } from "../models";
let Schema = mongoose.Schema;
const savedGigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    gigId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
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
exports.savedGigs = mongoose.model(config.CONSTANT.DB_MODEL_REF.SAVED_GIGS, savedGigSchema);
//# sourceMappingURL=savedGigModel.js.map