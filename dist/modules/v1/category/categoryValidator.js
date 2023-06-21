"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateAction = exports.validateEditCategory = exports.validateAddCategory = exports.validatelisting = void 0;
const config = require("../../../config");
const fieldsValidator_1 = require("../../../utils/fieldsValidator");
const celebrate_1 = require("celebrate");
const validatelisting = (0, celebrate_1.celebrate)({
    query: {
        userId: fieldsValidator_1.fieldsValidator.Id["optional"],
        categoryId: fieldsValidator_1.fieldsValidator.Id["optional"],
        skipCategory: fieldsValidator_1.fieldsValidator.Id["optional"],
        categoryType: celebrate_1.Joi.string().optional(),
        subCategoryId: fieldsValidator_1.fieldsValidator.Id["optional"],
        fromDate: fieldsValidator_1.fieldsValidator.fromDate,
        toDate: fieldsValidator_1.fieldsValidator.toDate,
        pageNo: fieldsValidator_1.fieldsValidator.pageNo,
        limit: fieldsValidator_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional().description("Search by name"),
        sortBy: celebrate_1.Joi.string().trim().valid("id", "name", "createdAt").optional().description("name, createdAt"),
        sortOrder: celebrate_1.Joi.number().optional(),
        status: celebrate_1.Joi.string().optional().valid(config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.DELETED),
        all: celebrate_1.Joi.boolean().optional().default(false),
    }
});
exports.validatelisting = validatelisting;
const validateAddCategory = (0, celebrate_1.celebrate)({
    body: {
        name: fieldsValidator_1.fieldsValidator.name["!minlength"],
        images: celebrate_1.Joi.array().optional(),
        categoryId: fieldsValidator_1.fieldsValidator.Id["optional"]
    }
});
exports.validateAddCategory = validateAddCategory;
const validateAction = (0, celebrate_1.celebrate)({
    body: {
        actionType: celebrate_1.Joi.string().optional(),
        status: celebrate_1.Joi.string().valid(config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.DELETED)
    }
});
exports.validateAction = validateAction;
const validateEditCategory = (0, celebrate_1.celebrate)({
    body: {
        Id: fieldsValidator_1.fieldsValidator.Id["required"],
        name: fieldsValidator_1.fieldsValidator.name["!minlength"],
        images: celebrate_1.Joi.array().optional(),
        categoryId: fieldsValidator_1.fieldsValidator.Id["optional"]
    }
});
exports.validateEditCategory = validateEditCategory;
//# sourceMappingURL=categoryValidator.js.map