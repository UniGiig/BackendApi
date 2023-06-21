"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.carts = void 0;
const mongoose_1 = require("mongoose");
const mongoose = require("mongoose");
const config = require("../../../config");
const schema = new mongoose_1.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, required: true },
    productName: { type: String, required: true },
    images: { type: [String], default: [] },
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    priceType: { type: String, required: true },
    productType: { type: String, default: "" },
    category: { type: String, default: "" },
    cartPriceType: { type: String, required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    offerPrice: { type: Number, default: 0 },
    offerDiscount: { type: Number, default: 0 },
    packetSize: { type: String, required: true, default: 1 },
    itemCode: { type: String, default: "" },
    brand: { type: String, default: "" },
    isAuction: { type: Boolean, default: false },
    stock: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    saleUm: { type: String, default: "" },
    gst: { type: String, default: "" },
    distributerPrice: { type: Number, default: 0 },
    status: {
        type: String, enum: [
            config.CONSTANT.STATUS.ACTIVE,
            config.CONSTANT.STATUS.INACTIVE
        ],
        default: config.CONSTANT.STATUS.ACTIVE
    },
    createdAt: { type: Date, default: Date.now }
});
exports.carts = (0, mongoose_1.model)(config.CONSTANT.DB_MODEL_REF.CART, schema);
//# sourceMappingURL=cartModel.js.map