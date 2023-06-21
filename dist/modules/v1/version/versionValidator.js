"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateVersionId = exports.validateVersionList = exports.validateAddEditVersion = void 0;
const config = require("../../../config");
const celebrate_1 = require("celebrate");
let validateAddEditVersion = (0, celebrate_1.celebrate)({
    body: celebrate_1.Joi.object({
        name: celebrate_1.Joi.string().min(10).required(),
        description: celebrate_1.Joi.string(),
        platform: celebrate_1.Joi.string()
            .trim()
            .required()
            .valid(config.CONSTANT.DEVICE_TYPE.ANDROID, config.CONSTANT.DEVICE_TYPE.IOS)
            .description("device OS '1'-Android, '2'-iOS"),
        updateType: celebrate_1.Joi.string().valid(config.CONSTANT.VERSION_UPDATE_TYPE.NORMAL, config.CONSTANT.VERSION_UPDATE_TYPE.FORCEFULLY).trim().required(),
        currentVersion: celebrate_1.Joi.string().required()
    }).unknown()
});
exports.validateAddEditVersion = validateAddEditVersion;
let validateVersionList = (0, celebrate_1.celebrate)({
    query: celebrate_1.Joi.object({
        pageNo: celebrate_1.Joi.number().required(),
        limit: celebrate_1.Joi.number().required(),
        searchKey: celebrate_1.Joi.string().optional().description("Search by Version name, title"),
        sortBy: celebrate_1.Joi.string().trim().valid("name", "title", "created").optional().description("name, title, created"),
        sortOrder: celebrate_1.Joi.number().optional().description("1 for asc, -1 for desc")
    }).unknown()
});
exports.validateVersionList = validateVersionList;
const validateVersionId = (0, celebrate_1.celebrate)({
    params: celebrate_1.Joi.object({
        versionId: celebrate_1.Joi.string()
            .trim()
            .regex(config.CONSTANT.REGEX.MONGO_ID)
            .required().error((errors) => {
            errors.forEach(err => {
                switch (err.type) {
                    case "string.regex.base":
                        err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["pattern"];
                        break;
                    case "any.empty":
                        err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["required"];
                        break;
                    case "any.required":
                        err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["required"];
                        break;
                    default:
                        break;
                }
            });
            return errors;
        })
    }).unknown()
});
exports.validateVersionId = validateVersionId;
//# sourceMappingURL=versionValidator.js.map