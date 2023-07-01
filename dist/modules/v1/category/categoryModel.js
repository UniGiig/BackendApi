"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categories = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config/index");
let Schema = mongoose.Schema;
const categorySchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    photoURL: String,
    title: { type: String, unique: true },
    description: { type: String, default: null },
}, {
    versionKey: false,
    timestamps: true
});
categorySchema.set("toObject", {
    virtuals: true
});
categorySchema.methods.toJSON = function () {
    let object = appUtils.smallClean(this.toObject());
    return object;
};
exports.categories = mongoose.model(config.CONSTANT.DB_MODEL_REF.CATEGORIES, categorySchema);
//# sourceMappingURL=categoryModel.js.map