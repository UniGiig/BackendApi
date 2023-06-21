"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contact_us = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const contactUsSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    mobileNo: { type: String, default: "" },
    messahe: { type: String, default: "" },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.PENDING,
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
    // wallet: { type: Number, default: 0 },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
contactUsSchema.set("toObject", {
    virtuals: true
});
contactUsSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export contact us model
exports.contact_us = mongoose.model(config.CONSTANT.DB_MODEL_REF.CONTACT_US, contactUsSchema);
//# sourceMappingURL=contactUsModel.js.map