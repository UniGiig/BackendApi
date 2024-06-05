"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUpdateChatStatus = exports.validateGet = exports.validateShowInterest = exports.validateApply = exports.validateGetApplicant = exports.validateGetApplicants = void 0;
const celebrate_1 = require("celebrate");
const config_1 = require("../../../config");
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
        whyHireMe: celebrate_1.Joi.string().required(),
        chatStatus: celebrate_1.Joi.string().valid(config_1.CONSTANT.GIG_CHAT_STATUS.NO_COMMUNICATION, config_1.CONSTANT.GIG_CHAT_STATUS.CLIENT_MESSAGED, config_1.CONSTANT.GIG_CHAT_STATUS.STUDENT_MESSAGED, config_1.CONSTANT.GIG_CHAT_STATUS.ONGOING_COMMUNICATION).optional()
    }
});
exports.validateShowInterest = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required(),
    }
});
exports.validateGet = (0, celebrate_1.celebrate)({
    query: {
        search: celebrate_1.Joi.string(),
        pageNo: celebrate_1.Joi.number().min(1),
        limit: celebrate_1.Joi.number().min(1)
    }
});
// update chat status validator
// NOTE: Find better way to validate a list of values
exports.validateUpdateChatStatus = (0, celebrate_1.celebrate)({
    body: {
        gigId: celebrate_1.Joi.string().required(),
        userId: celebrate_1.Joi.string().required(),
        chatStatus: celebrate_1.Joi.string().valid(config_1.CONSTANT.GIG_CHAT_STATUS.NO_COMMUNICATION, config_1.CONSTANT.GIG_CHAT_STATUS.CLIENT_MESSAGED, config_1.CONSTANT.GIG_CHAT_STATUS.STUDENT_MESSAGED, config_1.CONSTANT.GIG_CHAT_STATUS.ONGOING_COMMUNICATION).required()
    }
});
//# sourceMappingURL=studentGigValidator.js.map