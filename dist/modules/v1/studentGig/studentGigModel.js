"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.studentGigs = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const studentGigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
    gigId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },
    whyHireMe: { type: String, default: "" },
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
exports.studentGigs = mongoose.model(config.CONSTANT.DB_MODEL_REF.STUDENT_GIGS, studentGigSchema);
//# sourceMappingURL=studentGigModel.js.map