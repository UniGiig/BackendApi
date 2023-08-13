"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviews = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const reviewGigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
    clientId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.USERS },
    gigId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: config.CONSTANT.DB_MODEL_REF.GIGS },
    rating: { type: Number, min: 0, max: 5 },
    review: { type: String }
}, {
    versionKey: false,
    timestamps: true
});
reviewGigSchema.set("toObject", {
    virtuals: true
});
reviewGigSchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.reviews = mongoose.model(config.CONSTANT.DB_MODEL_REF.REVIEW_GIGS, reviewGigSchema);
//# sourceMappingURL=reviewModel.js.map