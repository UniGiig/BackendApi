"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settings = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
let Schema = mongoose.Schema;
let settingsSchema = new Schema({
    name: { type: String, trim: true, index: true, required: true },
    description: { type: String, default: "" },
    platform: {
        type: String,
        required: true,
        enum: [
            config.CONSTANT.DEVICE_TYPE.ANDROID,
            config.CONSTANT.DEVICE_TYPE.IOS
        ]
    },
    settingType: {
        type: String,
        enum: [
            config.CONSTANT.SETTING_TYPE.MAINTENANCE
        ]
    },
    isMaintenance: {
        type: Boolean,
        default: false
    },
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
settingsSchema.set("toObject", {
    virtuals: true
});
settingsSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// to set findAndModify false
//mongoose.set("useFindAndModify", false);
// Export version
exports.settings = mongoose.model(config.CONSTANT.DB_MODEL_REF.SETTINGS, settingsSchema);
//# sourceMappingURL=settingModel.js.map