"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePostGigRequired = exports.validatePostGig = void 0;
const celebrate_1 = require("celebrate");
exports.validatePostGig = (0, celebrate_1.celebrate)({
    body: {
        title: celebrate_1.Joi.string(),
        description: celebrate_1.Joi.string(),
        category: celebrate_1.Joi.string(),
        address: celebrate_1.Joi.string(),
        requirement: celebrate_1.Joi.number(),
        price: celebrate_1.Joi.number(),
        isNegotiable: celebrate_1.Joi.boolean(),
        isShowMobileNo: celebrate_1.Joi.boolean(),
        isShowLocation: celebrate_1.Joi.boolean(),
        location: celebrate_1.Joi.string(),
        comment: celebrate_1.Joi.string(),
    }
});
exports.validatePostGigRequired = (0, celebrate_1.celebrate)({
    body: {
        title: celebrate_1.Joi.string().required(),
        description: celebrate_1.Joi.string().required(),
        category: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().required(),
        requirement: celebrate_1.Joi.number().required(),
        price: celebrate_1.Joi.number().required(),
        isNegotiable: celebrate_1.Joi.boolean().required(),
        isShowMobileNo: celebrate_1.Joi.boolean().required(),
        isShowLocation: celebrate_1.Joi.boolean().required(),
        location: celebrate_1.Joi.string().required(),
        comment: celebrate_1.Joi.string().required(),
    }
});
// export const validateGetGigs = celebrate({
// })
//# sourceMappingURL=gigValidator.js.map