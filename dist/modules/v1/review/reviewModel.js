"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewGigs = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const reviewGigSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },
    clientId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },
    gigId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, default: "" },
    studentRating: { type: String, trim: true, default: "" },
    sstudentReview: { type: String, default: "" },
    rating: { type: String, trim: true, default: "" },
    review: { type: String, default: "" },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.PENDING,
            config.CONSTANT.STATUS.INACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    }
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
exports.reviewGigs = mongoose.model(config.CONSTANT.DB_MODEL_REF.REVIEW_GIGS, reviewGigSchema);
//# sourceMappingURL=reviewModel.js.map