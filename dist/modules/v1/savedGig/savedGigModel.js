"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.savedGigs = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const savedGigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
    title: { type: String, required: true },
    description: { type: String, required: false, default: '' },
    category: { type: String, required: true },
    address: { type: String, required: true },
    price: { type: Number, required: true },
    isPriceNegotiable: { type: Boolean, required: true, default: false },
    isShowMobileNo: { type: Boolean, required: true },
    isShowLocation: { type: Boolean, required: true },
    comment: { type: String, required: false, default: '' },
    dateTime: { type: Date, required: true },
    isDateTimeFlexible: { type: Boolean, required: true, default: true },
    appliedUsers: { type: Number, default: 0 },
    viewedUsers: { type: Number, default: 0 },
    status: { type: Number, required: false }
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