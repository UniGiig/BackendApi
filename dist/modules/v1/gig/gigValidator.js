"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateHireApplicant = exports.validateUnlistGig = exports.markCompleteGig = exports.validateCancelGig = exports.validateUpdateGig = exports.validateGetGig = exports.validateRescheduleGig = exports.validatePostGigRequired = exports.validatePaginationInput = void 0;
const celebrate_1 = require("celebrate");
exports.validatePaginationInput = (0, celebrate_1.celebrate)({
    query: {
        search: celebrate_1.Joi.string(),
        pageNo: celebrate_1.Joi.number().min(1),
        limit: celebrate_1.Joi.number().min(1)
    }
});
exports.validatePostGigRequired = (0, celebrate_1.celebrate)({
    body: {
        title: celebrate_1.Joi.string().required(),
        description: celebrate_1.Joi.string(),
        category: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().optional().allow(""),
        isVirtual: celebrate_1.Joi.bool().required(),
        isInPerson: celebrate_1.Joi.bool().required(),
        price: celebrate_1.Joi.number().required(),
        isPriceNegotiable: celebrate_1.Joi.boolean(),
        isShowMobileNo: celebrate_1.Joi.boolean().required(),
        isShowLocation: celebrate_1.Joi.boolean().required(),
        comment: celebrate_1.Joi.string().allow(""),
        dateTime: celebrate_1.Joi.string().required(),
        endDateTime: celebrate_1.Joi.string().required(),
        isDateTimeFlexible: celebrate_1.Joi.boolean().required(),
        recurringType: celebrate_1.Joi.string().required(),
        duration: celebrate_1.Joi.string().optional()
    }
});
exports.validateRescheduleGig = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string(),
        title: celebrate_1.Joi.string().required(),
        description: celebrate_1.Joi.string(),
        category: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().optional().allow(""),
        isVirtual: celebrate_1.Joi.bool().required(),
        isInPerson: celebrate_1.Joi.bool().required(),
        price: celebrate_1.Joi.number().required(),
        isPriceNegotiable: celebrate_1.Joi.boolean(),
        isShowMobileNo: celebrate_1.Joi.boolean().required(),
        isShowLocation: celebrate_1.Joi.boolean().required(),
        comment: celebrate_1.Joi.string().allow(""),
        reason: celebrate_1.Joi.string().allow(""),
        dateTime: celebrate_1.Joi.string().required(),
        endDateTime: celebrate_1.Joi.string().required(),
        isDateTimeFlexible: celebrate_1.Joi.boolean().required(),
        recurringType: celebrate_1.Joi.string().required()
    }
});
exports.validateGetGig = (0, celebrate_1.celebrate)({
    query: {
        id: celebrate_1.Joi.string(),
        search: celebrate_1.Joi.string(),
        limit: celebrate_1.Joi.number().optional(),
        pageNo: celebrate_1.Joi.number().optional(),
        isVirtual: celebrate_1.Joi.boolean().optional(),
        isInPerson: celebrate_1.Joi.boolean().optional()
    }
});
exports.validateUpdateGig = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string(),
        title: celebrate_1.Joi.string().required(),
        description: celebrate_1.Joi.string(),
        category: celebrate_1.Joi.string().required(),
        address: celebrate_1.Joi.string().optional().allow(""),
        isVirtual: celebrate_1.Joi.bool().required(),
        isInPerson: celebrate_1.Joi.bool().required(),
        price: celebrate_1.Joi.number().required(),
        isPriceNegotiable: celebrate_1.Joi.boolean(),
        isShowMobileNo: celebrate_1.Joi.boolean().required(),
        isShowLocation: celebrate_1.Joi.boolean().required(),
        comment: celebrate_1.Joi.string().allow(""),
        dateTime: celebrate_1.Joi.string().required(),
        endDateTime: celebrate_1.Joi.string().required(),
        isDateTimeFlexible: celebrate_1.Joi.boolean().required(),
        recurringType: celebrate_1.Joi.string().required(),
        duration: celebrate_1.Joi.string().optional()
    }
});
exports.validateCancelGig = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string(),
        reason: celebrate_1.Joi.string().allow('')
    }
});
exports.markCompleteGig = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string(),
        studentId: celebrate_1.Joi.string()
    }
});
exports.validateUnlistGig = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string()
    }
});
// export const validateGetGigs = celebrate({
// })
exports.validateHireApplicant = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required(),
        applicantId: celebrate_1.Joi.string().required()
    }
});
//# sourceMappingURL=gigValidator.js.map