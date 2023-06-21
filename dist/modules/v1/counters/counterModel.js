"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.counters = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
const counterSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    counter: { type: Number, default: 0 },
    model: { type: String, default: "" },
    startAt: { type: Number, default: 0 },
    incrementBy: { type: Number, default: 0 },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
counterSchema.set("toObject", {
    virtuals: true
});
counterSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export trade model
exports.counters = mongoose.model(config.CONSTANT.DB_MODEL_REF.COUNTER, counterSchema);
//# sourceMappingURL=counterModel.js.map