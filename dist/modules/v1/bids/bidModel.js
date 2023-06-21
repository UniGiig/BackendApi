"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bids = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils");
const config = require("../../../config");
let Schema = mongoose.Schema;
let bidsSchema = new Schema({
    sno: { type: Number, required: false },
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    productId: { type: mongoose.Schema.Types.ObjectId, trim: true, required: true, lowercase: true },
    bidAmount: { type: Number, default: 0 },
    userId: { type: mongoose.Schema.Types.ObjectId, required: false },
    bidTime: { type: Number, default: 0 },
    isBidWin: { type: Boolean, default: false },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.INACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
}, {
    versionKey: false,
    timestamps: true
});
bidsSchema.set("toObject", {
    virtuals: false
});
bidsSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export bids
exports.bids = mongoose.model(config.CONSTANT.DB_MODEL_REF.BIDS, bidsSchema);
//# sourceMappingURL=bidModel.js.map