"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orders = void 0;
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
const config = require("../../../config");
const base_1 = require("../base");
let Schema = mongoose.Schema;
const deliveryProductSchema = new Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, index: true, required: true },
    productName: { type: String, required: true },
    images: { type: [String], default: [] },
    priceType: { type: String, required: true },
    cartPriceType: { type: String, required: true },
    productType: { type: String },
    itemCode: { type: String, default: "" },
    saleUm: { type: String, default: "" },
    gst: { type: String, default: "" },
    calculatedGst: { type: Number, default: 0 },
    basePrice: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    discount: { type: Number, default: 0 },
    isAuction: { type: Boolean, default: false },
    distributerPrice: { type: Number, default: 0 },
    actualQuantity: { type: Number, default: 0 },
    quantity: { type: Number, required: true },
    free: { type: Boolean, required: true, default: false },
    price: { type: Number, required: true },
    offerPrice: { type: Number, default: 0 },
    offerDiscount: { type: Number, default: 0 },
    //packetSize: { type: Number, required: true, default: 1 },
    productPrice: { type: Number, default: 0 }
}, { _id: false });
const orderSchema = new Schema({
    // series: { type: Number, required: true },
    _id: { type: mongoose.Schema.Types.ObjectId, required: true, auto: true },
    userId: { type: mongoose.Schema.Types.ObjectId, trim: true, index: true, required: true },
    paymentStatus: {
        type: String,
        enum: [
            config.CONSTANT.PAYMENT_STATUS.SUCCESS,
            config.CONSTANT.PAYMENT_STATUS.FAILED,
            config.CONSTANT.PAYMENT_STATUS.PAYMENT_PENDING,
            config.CONSTANT.PAYMENT_STATUS.PENDING,
        ],
        default: config.CONSTANT.PAYMENT_STATUS.PENDING
    },
    invoiceNo: { type: String, default: "" },
    orderId: { type: String, default: "" },
    payablePrice: { type: Number, default: 0 },
    totalGst: { type: Number, default: 0 },
    userCode: { type: String, default: "" },
    // userLocation: { type: [Number], index: "2dsphere" }, // [longitude, latitude],
    name: { type: String, trim: true, index: true, required: true },
    pincode: { type: String, trim: true, index: true, lowercase: true, default: "" },
    address: { type: String, trim: true, index: true, default: "" },
    state: { type: String, trim: true, default: "" },
    houseNo: { type: String, trim: true, default: "" },
    city: { type: String, default: "" },
    landmark: { type: String, default: "" },
    mobileNo: { type: String, trim: true, index: true, default: "" },
    totalDiscount: { type: Number, default: 0 },
    countryCode: { type: String, trim: true, default: "" },
    profilePicture: { type: String, default: "" },
    paymentMode: { type: String, default: "" },
    paymentData: { type: String, default: "" },
    checksum: { type: String, default: "" },
    isCashBack: { type: Boolean, default: false },
    paytmOrderId: { type: String, default: "" },
    deliveryProducts: [deliveryProductSchema],
    totalPrice: { type: Number, default: 0 },
    finalAmount: { type: Number, default: 0 },
    cashbackAmount: { type: Number, default: 0 },
    userRate: { type: Number, default: 0 },
    itemRate: { type: Number, default: 0 },
    // transectionId: { type: String, default: "" },
    offerId: { type: mongoose.Schema.Types.ObjectId },
    userFeedback: { type: String, trim: true, default: "" },
    itemFeedback: { type: String, trim: true, default: "" },
    status: {
        type: String,
        enum: [
            config.CONSTANT.ORDER_STATUS.PENDING,
            config.CONSTANT.ORDER_STATUS.ACCEPT,
            config.CONSTANT.ORDER_STATUS.REJECT,
            config.CONSTANT.ORDER_STATUS.CANCEL_BY_USER,
            config.CONSTANT.ORDER_STATUS.PAYMENT_REQUEST,
            config.CONSTANT.ORDER_STATUS.COMPLETED,
            config.CONSTANT.ORDER_STATUS.DELIVERED,
            config.CONSTANT.ORDER_STATUS.CANCEL
        ],
        default: config.CONSTANT.ORDER_STATUS.ACCEPT
    },
    orderCreated: { type: Number, default: 0 },
    rateAt: { type: Number, default: 0 },
    deliveryDate: { type: Number, default: 0 },
    rejectReason: { type: String, default: "" },
    created: { type: Number, default: 0 },
    transactionId: { type: String, default: "", index: true },
    otp: { type: String, default: "" },
    isOtpVerified: { type: Boolean, default: false },
    isDeliveryBoy: { type: Boolean, default: false },
    totalRefund: { type: Number, default: 0 },
    cancelDate: { type: Number, default: 0 },
}, {
    versionKey: false,
    timestamps: true
});
orderSchema.set("toObject", {
    virtuals: true
});
orderSchema.set("toJSON", {
    virtuals: true
});
orderSchema.methods.toJSON = function () {
    let object = appUtils.clean(this.toObject());
    return object;
};
orderSchema.pre("save", async function (next) {
    const counterDetails = await base_1.baseDao.findOne("counters", { model: config.CONSTANT.DB_MODEL_REF.ORDER }, {}, { lean: true }, {});
    this.orderId = `ORD${counterDetails.counter + 1}`;
    await base_1.baseDao.findOneAndUpdate("counters", { model: config.CONSTANT.DB_MODEL_REF.ORDER }, { $inc: { counter: 1 } }, {});
    next();
});
orderSchema.pre("save", async function (next) {
    const counterDetails = await base_1.baseDao.findOne("counters", { model: config.CONSTANT.DB_MODEL_REF.INVOICE_COUNTER }, {}, { lean: true }, {});
    this.invoiceNo = `INV${appUtils.getCurrentFinancialYear()}${counterDetails.counter + 1}`;
    await base_1.baseDao.findOneAndUpdate("counters", { model: config.CONSTANT.DB_MODEL_REF.INVOICE_COUNTER }, { $inc: { counter: 1 } }, {});
    next();
});
// orderSchema.plugin(autoIncrement.plugin, {
// 	model: "orders",
// 	field: "series",
// 	startAt: 1,
// 	incrementBy: 1
// });
// orderSchema.post("save", async (docs, next) => {
// 	docs = docs.toJSON();
// 	const sno = docs["series"];
// 	let generateStringId, id;
// 	if (sno < 1000) {
// 		generateStringId = (sno + 1000).toString();
// 		id = "OD" + generateStringId.substr(1);
// 	} else {
// 		generateStringId = sno.toString();
// 		id = "OD" + generateStringId;
// 	}
// 	await BaseDaoE.updateOne("orders", { _id: mongoose.Types.ObjectId(docs["_id"]) }, { "$set": { orderId: id } }, {});
// 	next();
// });
// Export order
exports.orders = mongoose.model(config.CONSTANT.DB_MODEL_REF.ORDER, orderSchema);
//# sourceMappingURL=orderModel.js.map