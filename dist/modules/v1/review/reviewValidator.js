"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateSubmitReview = exports.validateGetReviews = void 0;
const celebrate_1 = require("celebrate");
exports.validateGetReviews = (0, celebrate_1.celebrate)({
    query: {
        userId: celebrate_1.Joi.string().required(),
    }
});
exports.validateSubmitReview = (0, celebrate_1.celebrate)({
    body: {
        rating: celebrate_1.Joi.number().max(5).min(0).required(),
        review: celebrate_1.Joi.string().required(),
        studentId: celebrate_1.Joi.string(),
        gigId: celebrate_1.Joi.string().required()
    }
});
//# sourceMappingURL=reviewValidator.js.map