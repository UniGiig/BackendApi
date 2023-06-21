"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoice_counter = void 0;
// import * as bcrypt from "bcrypt";
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
let Schema = mongoose.Schema;
const InvoiceCounterSchema = new Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    count: { type: Number },
    financialYear: { type: String, index: true }
}, {
    versionKey: false,
    timestamps: true
});
InvoiceCounterSchema.set("toObject", {
    virtuals: true
});
InvoiceCounterSchema.set("toJSON", {
    virtuals: true
});
InvoiceCounterSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export requests
exports.invoice_counter = mongoose.model(config.CONSTANT.DB_MODEL_REF.INVOICE_COUNTER, InvoiceCounterSchema);
//# sourceMappingURL=invoiceCounterModel.js.map