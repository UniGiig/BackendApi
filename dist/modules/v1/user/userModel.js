"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
const userSchema = new Schema({
    sno: { type: String, required: false },
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    facebookId: { type: String, trim: true, index: true },
    isFacebookLogin: { type: Boolean, default: false },
    googleId: { type: String, trim: true, index: true },
    isGoogleLogin: { type: Boolean, default: false },
    appleId: { type: String, trim: true, index: true },
    isAppleLogin: { type: Boolean, default: false },
    name: { type: String, trim: true, index: true, required: false, default: "User" },
    email: { type: String, trim: true, index: true, lowercase: true, default: "" },
    countryCode: { type: String, trim: true, index: true, default: "" },
    mobileNo: { type: String, trim: true, index: true, default: "" },
    isMobileVerified: { type: Boolean, default: false },
    isEmailVerified: { type: Boolean, default: false },
    fullMobileNo: { type: String, trim: true, index: true, default: "" },
    salt: { type: String, required: false },
    hash: { type: String, required: false },
    isForgotPassword: { type: Boolean, default: false },
    otp: { type: String, required: false },
    otpCreated: { type: Number, required: false },
    profilePicture: { type: String, default: "" },
    action: {
        actionId: { type: String, default: "" },
        actionType: { type: String, default: "" },
        isActionVerified: { type: Boolean, default: false },
    },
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
    // wallet: { type: Number, default: 0 },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
userSchema.set("toObject", {
    virtuals: true
});
userSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
exports.users = mongoose.model(config.CONSTANT.DB_MODEL_REF.USERS, userSchema);
//# sourceMappingURL=userModel.js.map