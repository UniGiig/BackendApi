"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.product_types = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils");
const config = require("../../../config");
let Schema = mongoose.Schema;
let productTypeSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    name: { type: String, trim: true, required: true },
    name_lowecase: { type: String, trim: true, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId },
    subCategoryId: { type: mongoose.Schema.Types.ObjectId },
    images: { type: [String], required: false },
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.INACTIVE,
            config.CONSTANT.STATUS.DELETED,
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
}, {
    versionKey: false,
    timestamps: true
});
productTypeSchema.set("toObject", {
    virtuals: false
});
productTypeSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export product type
exports.product_types = mongoose.model(config.CONSTANT.DB_MODEL_REF.PRODUCT_TYPE, productTypeSchema);
//# sourceMappingURL=productTypeModel.js.map