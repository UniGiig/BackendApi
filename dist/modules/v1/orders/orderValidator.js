"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.changeForgotPassword = exports.forgotPassword = exports.validateOrderSummery = exports.validateOrder = void 0;
const celebrate_1 = require("celebrate");
const utils_1 = require("../../../utils");
const AddProduct = celebrate_1.Joi.object({
    productId: utils_1.fieldsValidator.productId,
    //packetSize: fieldsValidator.quantity,
    productName: celebrate_1.Joi.string().required(),
    images: celebrate_1.Joi.array().optional(),
    priceType: celebrate_1.Joi.string().trim().required(),
    offerPrice: celebrate_1.Joi.number().default(0).optional(),
    offerDiscount: celebrate_1.Joi.number().default(0).optional(),
    cartPriceType: celebrate_1.Joi.string().required(),
    quantity: celebrate_1.Joi.number().required(),
    productType: celebrate_1.Joi.string().trim().allow("").default("").optional(),
    category: celebrate_1.Joi.string().trim().allow("").default("").optional(),
    price: celebrate_1.Joi.number().required(),
    itemCode: celebrate_1.Joi.string().optional().allow(""),
    brand: celebrate_1.Joi.string().optional().allow(""),
    gst: celebrate_1.Joi.string().optional().allow(""),
    isAuction: celebrate_1.Joi.boolean().optional().default(false),
    distributerPrice: celebrate_1.Joi.number().optional(),
    calculatedGst: celebrate_1.Joi.number().optional(),
    basePrice: celebrate_1.Joi.number().optional(),
    discountAmount: celebrate_1.Joi.number().optional(),
    discount: celebrate_1.Joi.number().optional(),
});
exports.validateOrder = (0, celebrate_1.celebrate)({
    body: {
        deliveryProducts: celebrate_1.Joi.array().items(AddProduct),
        isAgree: celebrate_1.Joi.boolean().default(false).optional(),
        offerId: utils_1.fieldsValidator.offerId,
        totalDiscount: celebrate_1.Joi.number().default(0).optional(),
        totalPrice: celebrate_1.Joi.number().required(),
        address: utils_1.fieldsValidator.address,
        payablePrice: celebrate_1.Joi.number().required(),
        totalGst: celebrate_1.Joi.number().required(),
        state: utils_1.fieldsValidator.state,
        district: celebrate_1.Joi.string().allow(""),
        city: utils_1.fieldsValidator.city,
        pincode: utils_1.fieldsValidator.pincode,
        paymentMode: celebrate_1.Joi.string().trim().required(),
        free: celebrate_1.Joi.boolean().default(false).optional(),
        isSingleProductOrder: celebrate_1.Joi.boolean().default(false).optional()
        // mobileNo: fieldsValidator.mobileNo["required"],
        // countryCode: fieldsValidator.countryCode["required"],
    }
});
exports.validateOrderSummery = (0, celebrate_1.celebrate)({
    body: {
        orderId: celebrate_1.Joi.string().trim().required(),
        notification: celebrate_1.Joi.number().default(0)
    }
});
exports.forgotPassword = (0, celebrate_1.celebrate)({
    body: {
        email: utils_1.fieldsValidator.email['optional'],
        countryCode: utils_1.fieldsValidator.countryCode['optional'],
        mobileNo: utils_1.fieldsValidator.mobileNo['optional']
    }
});
exports.changeForgotPassword = (0, celebrate_1.celebrate)({
    body: {
        actionId: utils_1.fieldsValidator.actionId,
        userId: utils_1.fieldsValidator.userId["required"],
        password: celebrate_1.Joi.string().required(),
        deviceId: utils_1.fieldsValidator.deviceId
    }
});
//# sourceMappingURL=orderValidator.js.map