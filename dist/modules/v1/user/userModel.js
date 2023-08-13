"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.users = exports.UserType = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
var UserType;
(function (UserType) {
    UserType[UserType["client"] = 0] = "client";
    UserType[UserType["student"] = 1] = "student";
})(UserType = exports.UserType || (exports.UserType = {}));
const userSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    firstName: String,
    lastName: String,
    address: String,
    email: String,
    password: String,
    countryCode: String,
    mobileNo: String,
    fullMobileNo: String,
    isMobileVerified: { type: Boolean, default: false },
    isEmailVerified: { type: Boolean, default: false },
    userType: Number,
    zipcode: String,
    isPushNotification: { type: Boolean, default: false },
    pushNotificationKey: String,
    profilePicture: String,
    facebookId: { type: String, trim: true, index: true },
    isFacebookLogin: { type: Boolean, default: false },
    googleId: { type: String, trim: true, index: true },
    isGoogleLogin: { type: Boolean, default: false },
    appleId: { type: String, trim: true, index: true },
    isAppleLogin: { type: Boolean, default: false },
    averageRating: { type: Number, default: 0 },
    numOfReviews: { type: Number, default: 0 },
    services: { type: (Array), default: [] },
    aboutYourSelf: { type: String, default: '' },
    jobsCompleted: { type: (Array), default: [] },
    jobsApplied: { type: Number, default: 0 },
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
userSchema.set("toObject", {
    virtuals: true
});
userSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
exports.users = mongoose.model(config.CONSTANT.DB_MODEL_REF.USERS, userSchema);
//# sourceMappingURL=userModel.js.map