"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateApply = exports.validateGetApplicants = void 0;
const celebrate_1 = require("celebrate");
exports.validateGetApplicants = (0, celebrate_1.celebrate)({
    query: {
        gigId: celebrate_1.Joi.string().required()
    }
});
exports.validateApply = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required()
    }
});
//# sourceMappingURL=studentGigValidator.js.map