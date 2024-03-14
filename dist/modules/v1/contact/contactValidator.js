"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateContact = void 0;
const celebrate_1 = require("celebrate");
exports.validateContact = (0, celebrate_1.celebrate)({
    body: {
        name: celebrate_1.Joi.string().optional(),
        email: celebrate_1.Joi.string().optional(),
        message: celebrate_1.Joi.string().optional()
    }
});
//# sourceMappingURL=contactValidator.js.map