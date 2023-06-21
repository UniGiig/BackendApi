"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContactUs = void 0;
const celebrate_1 = require("celebrate");
exports.validateContactUs = (0, celebrate_1.celebrate)({
    body: {
        name: celebrate_1.Joi.string().optional(),
        email: celebrate_1.Joi.string().trim().optional(),
        mobileNo: celebrate_1.Joi.string().trim().optional(),
        message: celebrate_1.Joi.string().trim().optional(),
    }
});
//# sourceMappingURL=contactUsValidator.js.map