"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versions = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const versionSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    version: { type: String, default: "1.0.0" },
    deviceType: {
        type: String,
        enum: [
            config.CONSTANT.DEVICE_TYPE.IOS,
            config.CONSTANT.DEVICE_TYPE.ANDROID
        ],
        default: config.CONSTANT.DEVICE_TYPE.IOS
    },
    isForceUpdate: { type: Boolean, default: false },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.INACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    }
}, {
    versionKey: false,
    timestamps: true
});
versionSchema.set("toObject", {
    virtuals: true
});
versionSchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.versions = mongoose.model(config.CONSTANT.DB_MODEL_REF.VERSION, versionSchema);
//# sourceMappingURL=versionModel.js.map