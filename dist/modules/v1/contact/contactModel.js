"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.contacts = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
const contactSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    name: { type: String, default: '' },
    email: { type: String, default: '' },
    message: { type: String, default: '' },
    status: { type: String, enum: Object.values(config.CONSTANT.STATUS), default: config.CONSTANT.STATUS.ACTIVE }
}, {
    versionKey: false,
    timestamps: true
});
contactSchema.set("toObject", {
    virtuals: true
});
contactSchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.contacts = mongoose.model(config.CONSTANT.DB_MODEL_REF.CONTACT, contactSchema);
//# sourceMappingURL=contactModel.js.map