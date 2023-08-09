"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gigReviews = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const gigReviewSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: String, trim: true, index: true, default: "" },
    clientId: { type: String, trim: true, index: true, default: "" },
    gigId: { type: String, trim: true, index: true, default: "" },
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
        default: config.CONSTANT.STATUS.PENDING
    },
}, {
    versionKey: false,
    timestamps: true
});
gigReviewSchema.set("toObject", {
    virtuals: true
});
gigReviewSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
exports.gigReviews = mongoose.model(config.CONSTANT.DB_MODEL_REF.GIG_REVIEW, gigReviewSchema);
//# sourceMappingURL=gigReviewModel.js.map