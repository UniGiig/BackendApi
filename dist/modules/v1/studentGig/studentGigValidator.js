"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateGet = exports.validateApply = exports.validateGetApplicant = exports.validateGetApplicants = void 0;
const celebrate_1 = require("celebrate");
exports.validateGetApplicants = (0, celebrate_1.celebrate)({
    query: {
        gigId: celebrate_1.Joi.string().required(),
        search: celebrate_1.Joi.string(),
        pageNo: celebrate_1.Joi.number().min(1),
        limit: celebrate_1.Joi.number().min(1)
    }
});
exports.validateGetApplicant = (0, celebrate_1.celebrate)({
    query: {
        gigId: celebrate_1.Joi.string().required(),
        studentId: celebrate_1.Joi.string().required()
    }
});
exports.validateApply = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required(),
        whyHireMe: celebrate_1.Joi.string().required()
    }
});
exports.validateGet = (0, celebrate_1.celebrate)({
    query: {
        search: celebrate_1.Joi.string(),
        pageNo: celebrate_1.Joi.number().min(1),
        limit: celebrate_1.Joi.number().min(1)
    }
});
//# sourceMappingURL=studentGigValidator.js.map