"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validatePostGigRequired = void 0;
const celebrate_1 = require("celebrate");
exports.validatePostGigRequired = (0, celebrate_1.celebrate)({
    body: {
        title: celebrate_1.Joi.string().required(),
        description: celebrate_1.Joi.string(),
        category: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().required(),
        price: celebrate_1.Joi.number().required(),
        isPriceNegotiable: celebrate_1.Joi.boolean(),
        isShowMobileNo: celebrate_1.Joi.boolean().required(),
        isShowLocation: celebrate_1.Joi.boolean().required(),
        comment: celebrate_1.Joi.string(),
        dateTime: celebrate_1.Joi.string().required(),
        endDateTime: celebrate_1.Joi.string().required(),
        isDateTimeFlexible: celebrate_1.Joi.boolean().required(),
    }
});
// export const validateGetGigs = celebrate({
// })
//# sourceMappingURL=gigValidator.js.map