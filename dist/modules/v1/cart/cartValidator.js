"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateListCart = exports.validateDeleteCart = exports.validateAddCart = void 0;
const fieldsValidator_1 = require("../../../utils/fieldsValidator");
const celebrate_1 = require("celebrate");
const validateAddCart = (0, celebrate_1.celebrate)({
    body: {
        productId: fieldsValidator_1.fieldsValidator.productId,
        packetSize: celebrate_1.Joi.string().required(),
        productName: celebrate_1.Joi.string().required(),
        images: celebrate_1.Joi.array().optional(),
        priceType: celebrate_1.Joi.string().trim().required(),
        cartPriceType: celebrate_1.Joi.string().trim().required(),
        quantity: celebrate_1.Joi.number().required(),
        productType: celebrate_1.Joi.string().trim().allow("").default("").optional(),
        category: celebrate_1.Joi.string().trim().allow("").default("").optional(),
        price: celebrate_1.Joi.number().required(),
        offerPrice: celebrate_1.Joi.number().default(0).optional(),
        offerDiscount: celebrate_1.Joi.number().default(0).optional(),
        itemCode: celebrate_1.Joi.string().optional().allow(""),
        brand: celebrate_1.Joi.string().optional().allow(""),
        isAuction: celebrate_1.Joi.boolean().optional(),
        stock: celebrate_1.Joi.number().default(0).optional(),
        discount: celebrate_1.Joi.number().default(0).optional(),
        saleUm: celebrate_1.Joi.string().optional().allow(""),
        gst: celebrate_1.Joi.string().optional().allow(""),
        distributerPrice: celebrate_1.Joi.number().default(0).optional(),
    }
});
exports.validateAddCart = validateAddCart;
const validateDeleteCart = (0, celebrate_1.celebrate)({
    query: {
        productId: fieldsValidator_1.fieldsValidator.productId
    }
});
exports.validateDeleteCart = validateDeleteCart;
const validateListCart = (0, celebrate_1.celebrate)({
    query: {}
});
exports.validateListCart = validateListCart;
//# sourceMappingURL=cartValidator.js.map