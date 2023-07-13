"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login_histories = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const constant_1 = require("../../../config/constant");
let Schema = mongoose.Schema;
let loginHistorySchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: constant_1.CONSTANT.DB_MODEL_REF.USERS
    },
    salt: { type: String },
    isLogin: { type: Boolean, default: false },
    lastLogin: { type: Number },
    deviceId: { type: String },
    remoteAddress: { type: String },
    platform: {
        type: String,
        required: true,
        enum: [
            constant_1.CONSTANT.DEVICE_TYPE.ANDROID,
            constant_1.CONSTANT.DEVICE_TYPE.IOS,
            constant_1.CONSTANT.DEVICE_TYPE.WEB
        ]
    },
    deviceToken: { type: String, index: true },
    refreshToken: { type: String, index: true },
    arn: { type: String },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
loginHistorySchema.set("toObject", {
    virtuals: true
});
loginHistorySchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// to set findAndModify false
// mongoose.set("useFindAndModify", false);
/**
 * @description it is not in camelCase b/c mongoose gives that same as of our collections names
 */
exports.login_histories = mongoose.model(constant_1.CONSTANT.DB_MODEL_REF.LOGIN_HISTORY, loginHistorySchema);
//# sourceMappingURL=loginHistoryModel.js.map