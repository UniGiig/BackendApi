"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigs = exports.Status = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
var Status;
(function (Status) {
    Status["Scheduled"] = "scheduled";
    Status["Pending"] = "pending";
    Status["Past"] = "past";
})(Status = exports.Status || (exports.Status = {}));
const gigSchema = new Schema({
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
gigSchema.set("toObject", {
    virtuals: true
});
gigSchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.gigs = mongoose.model(config.CONSTANT.DB_MODEL_REF.GIGS, gigSchema);
//# sourceMappingURL=gigModel.js.map