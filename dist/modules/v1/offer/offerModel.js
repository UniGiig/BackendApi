"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.offers = void 0;
const mongoose = require("mongoose");
const config = require("../../../config");
const offerProductSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, required: true },
    productName: { type: String, required: true },
    images: { type: [String], default: [] },
    priceType: { type: String, required: true },
    productType: { type: String },
    price: { type: Number, required: true, default: 1 },
    packetSize: { type: Number, required: true, default: 1 },
    packetNo: { type: Number, required: true, default: 1 }
}, { _id: false });
let offerSchema = new mongoose.Schema({
    couponCode: { type: String, trim: true, index: true, default: "" },
    offerProducts: offerProductSchema,
    offerTitle: { type: String, default: "" },
    sponsor: { type: String, default: "" },
    details: { type: String, default: "" },
    startDate: { type: Number, default: 0 },
    endDate: { type: Number, default: 0 },
    minAmount: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    maxDiscount: { type: Number, default: 0 },
    totalRedemption: { type: Number, default: 0 },
    productStoreId: { type: mongoose.Schema.Types.ObjectId },
    isVisible: { type: Boolean, default: true },
    offerOn: [{ type: String }],
    isNewUser: { type: Boolean, default: false },
    showOfferType: { type: String,
        enum: [config.CONSTANT.DISCOUNT_USER.ALL, config.CONSTANT.DISCOUNT_USER.SELECTED],
        default: config.CONSTANT.DISCOUNT_USER.ALL
    },
    userIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: config.CONSTANT.DB_MODEL_REF.USERS
        }],
    productIds: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: config.CONSTANT.DB_MODEL_REF.PRODUCTS
        }],
    userId: { type: mongoose.Schema.Types.ObjectId, required: false },
    userCodeLimit: { type: Number, default: 0 },
    brand: {
        name: { type: String, default: "" },
        brandId: { type: mongoose.Schema.Types.ObjectId }
    },
    discountType: {
        type: String,
        enum: [
            config.CONSTANT.DISCOUNT_TYPE.DISCOUNT,
            config.CONSTANT.DISCOUNT_TYPE.CASHBACK,
            config.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT,
            config.CONSTANT.DISCOUNT_TYPE.PRODUCT
        ],
        default: config.CONSTANT.DISCOUNT_TYPE.DISCOUNT
    },
    users: [{
            type: mongoose.Schema.Types.ObjectId,
            ref: config.CONSTANT.DB_MODEL_REF.USERS
        }],
    usedBy: [{
            _id: false,
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: config.CONSTANT.DB_MODEL_REF.USERS
            },
            total: { type: Number }
        }],
    status: {
        type: String,
        enum: [
            config.CONSTANT.STATUS.INACTIVE,
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.DELETED
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
    entityId: { type: mongoose.Schema.Types.ObjectId },
    created: { type: Number }
}, {
    versionKey: false,
    timestamps: true
});
exports.offers = mongoose.model(config.CONSTANT.DB_MODEL_REF.OFFER, offerSchema);
//# sourceMappingURL=offerModel.js.map