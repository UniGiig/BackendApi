"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.homes = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
// import { Elasticsearch } from "../../../lib/elasticsearch";
// let elasticSearch = new Elasticsearch();
let Schema = mongoose.Schema;
const homeSchema = new Schema({
    sno: { type: String, required: false },
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    isScrollMsg: { type: Boolean, default: false },
    scrollMsg: { type: String, default: "" },
    isNotification: { type: Boolean, default: false },
    notificationMsg: { type: String, default: "" },
    slidderImages: { type: [String], default: [] },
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
homeSchema.set("toObject", {
    virtuals: true
});
homeSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export fund model
exports.homes = mongoose.model(config.CONSTANT.DB_MODEL_REF.HOME, homeSchema);
//# sourceMappingURL=homeModel.js.map