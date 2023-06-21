"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.products = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils");
const config = require("../../../config");
let Schema = mongoose.Schema;
let productSchema = new Schema({
    sno: { type: Number, required: false },
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    itemCode: {
        type: String,
        default: ""
    },
    productName: { type: String, trim: true, required: true },
    productNameLc: { type: String, trim: true, lowercase: true },
    brand: { type: String, enum: [config.CONSTANT.BRAND.BRANDED, config.CONSTANT.BRAND.UNBRANDED] },
    saleTypeId: {
        type: mongoose.Schema.Types.ObjectId,
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
    },
    subCategory: {
        type: mongoose.Schema.Types.ObjectId,
    },
    categories: {
        type: [mongoose.Schema.Types.ObjectId],
    },
    isAuction: { type: Boolean, default: false },
    images: { type: [String], required: false },
    userId: { type: String, required: false },
    //threshold: { type: Number, default: 0 }, // System should notify below this
    stock: { type: Number, required: true, default: 0 },
    discount: { type: Number, default: 0 },
    priceType: {
        type: String,
        enum: [
            config.CONSTANT.PRICE_TYPE.PER_KG,
            config.CONSTANT.PRICE_TYPE.PER_GM,
            config.CONSTANT.PRICE_TYPE.PER_PIECE
        ]
    },
    packagingSize: { type: String, default: "" },
    baseUm: { type: String, default: "" },
    saleUm: { type: String, default: "" },
    saleToBaseUm: {
        id: { type: Number, default: 0 },
        unit: { type: String, default: "" },
        packSize: { type: Number, default: 0 }
    },
    minimumOrderQuantity: { type: Number, default: 0 },
    gst: { type: String, default: 0 },
    description: { type: String, default: "" },
    benefit: { type: String, default: "" },
    howToUse: { type: String, default: "" },
    productInfo: { type: String, default: "" },
    countryOfOrigin: { type: String, default: "" },
    weight: { type: String, default: "" },
    packedBy: { type: String, default: "" },
    shelfLife: { type: String, default: "" },
    expiryDate: { type: Date, default: "" },
    mrp: { type: Number, default: 0 },
    priceGroupA: { type: Number, default: 0 },
    priceGroupB: { type: Number, default: 0 },
    priceGroupC: { type: Number, default: 0 },
    productType: {
        type: mongoose.Schema.Types.ObjectId,
    },
    condition: { type: String, default: "" },
    isDealOfTheDay: { type: Boolean, default: false },
    dealStartTime: { type: Date, default: "" },
    dealEndTime: { type: Date, default: "" },
    isTopSelling: { type: Boolean, default: false },
    // Auction Details
    bidStartDate: { type: Date, default: "" },
    bidEndDate: { type: Date, default: "" },
    minimumBidAmount: { type: Number, default: 0 },
    quantity: { type: Number, default: 0 },
    bidTimer: { type: Number, default: 0 },
    minimumBidAmountIncrement: { type: Number, default: 0 },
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
productSchema.set("toObject", {
    virtuals: false
});
productSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
// Export product
exports.products = mongoose.model(config.CONSTANT.DB_MODEL_REF.PRODUCTS, productSchema);
//# sourceMappingURL=productModel.js.map