"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigHistories = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
const gigHistorySchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    gigId: { type: mongoose.Schema.Types.ObjectId, required: true },
    title: { type: String, required: true },
    description: { type: String, required: false, default: '' },
    reason: { type: String, default: "" },
    category: { type: String, required: true },
    address: { type: String, default: "" },
    price: { type: Number, required: true },
    isPriceNegotiable: { type: Boolean, required: true, default: false },
    isShowMobileNo: { type: Boolean, required: true },
    isShowLocation: { type: Boolean, required: true },
    comment: { type: String, required: false, default: '' },
    dateTime: { type: Date, required: true },
    endDateTime: { type: Date, required: true },
    isDateTimeFlexible: { type: Boolean, required: true, default: true },
    recurringType: { type: String, enum: Object.values(config.CONSTANT.RECURRING_TYPE), default: '' },
    action: { type: String, default: "" },
    status: { type: String, enum: Object.values(config.CONSTANT.GIG_STATUS), default: config.CONSTANT.GIG_STATUS.PENDING }
}, {
    versionKey: false,
    timestamps: true
});
gigHistorySchema.set("toObject", {
    virtuals: true
});
gigHistorySchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.gigHistories = mongoose.model(config.CONSTANT.DB_MODEL_REF.GIG_HISTORY, gigHistorySchema);
//# sourceMappingURL=gigHistoryModel.js.map