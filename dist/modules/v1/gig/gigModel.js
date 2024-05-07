"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigs = exports.RecurringType = exports.GigStatus = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
var GigStatus;
(function (GigStatus) {
    GigStatus["Scheduled"] = "scheduled";
    GigStatus["Pending"] = "pending";
    GigStatus["Past"] = "past";
    GigStatus["Canceled"] = "canceled";
    GigStatus["Unlist"] = "unlist";
})(GigStatus = exports.GigStatus || (exports.GigStatus = {}));
var RecurringType;
(function (RecurringType) {
    RecurringType["Onetime"] = "onetime";
    RecurringType["Daily"] = "daily";
    RecurringType["Monthly"] = "monthly";
    RecurringType["Weekly"] = "weekly";
})(RecurringType = exports.RecurringType || (exports.RecurringType = {}));
;
const gigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
    title: { type: String, required: true },
    description: { type: String, required: false, default: '' },
    category: { type: String, required: true },
    address: { type: String, default: "" },
    isVirtual: { type: Boolean, required: true },
    isInPerson: { type: Boolean, required: true },
    reason: { type: String, default: "" },
    price: { type: Number, required: true },
    isPriceNegotiable: { type: Boolean, required: true, default: false },
    isShowMobileNo: { type: Boolean, required: true },
    isShowLocation: { type: Boolean, required: true },
    comment: { type: String, required: false, default: '' },
    gigId: { type: mongoose.Schema.Types.ObjectId },
    dateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true },
    isDateTimeFlexible: { type: Boolean, required: true, default: true },
    isEndDate: { type: Boolean, default: false },
    duration: { type: String, default: "" },
    appliedUsers: { type: Number, default: 0 },
    viewedUsers: { type: Number, default: 0 },
    status: { type: String, enum: Object.values(config.CONSTANT.GIG_STATUS), default: config.CONSTANT.GIG_STATUS.ACTIVE },
    recurringType: { type: String, enum: Object.values(config.CONSTANT.RECURRING_TYPE), default: '' }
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