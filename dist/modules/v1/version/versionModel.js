"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.versions = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
let Schema = mongoose.Schema;
let versionSchema = new Schema({
    name: { type: String, trim: true, index: true, required: true },
    description: { type: String, trim: true, required: true },
    version: { type: String },
    platform: {
        type: String,
        required: true,
        enum: [
            config.CONSTANT.DEVICE_TYPE.ANDROID,
            config.CONSTANT.DEVICE_TYPE.IOS
        ]
    },
    updateType: {
        type: String,
        required: true,
        enum: [
            config.CONSTANT.VERSION_UPDATE_TYPE.NORMAL,
            config.CONSTANT.VERSION_UPDATE_TYPE.FORCEFULLY
        ]
    },
    currentVersion: { type: Boolean, default: false },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.BLOCKED,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
versionSchema.set("toObject", {
    virtuals: true
});
versionSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// to set findAndModify false
//mongoose.set("useFindAndModify", false);
// Export version
exports.versions = mongoose.model(config.CONSTANT.DB_MODEL_REF.VERSION, versionSchema);
//# sourceMappingURL=versionModel.js.map