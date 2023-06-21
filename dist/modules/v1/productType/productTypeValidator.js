"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEditProductType = exports.validateAddProductType = exports.validatelisting = void 0;
const config = require("../../../config");
const fieldsValidator_1 = require("../../../utils/fieldsValidator");
const celebrate_1 = require("celebrate");
const validatelisting = (0, celebrate_1.celebrate)({
    query: {
        categoryId: fieldsValidator_1.fieldsValidator.Id["optional"],
        subCategoryId: fieldsValidator_1.fieldsValidator.Id["optional"],
        fromDate: fieldsValidator_1.fieldsValidator.fromDate,
        toDate: fieldsValidator_1.fieldsValidator.toDate,
        pageNo: fieldsValidator_1.fieldsValidator.pageNo,
        limit: fieldsValidator_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional().description("Search by Name"),
        sortBy: celebrate_1.Joi.string().trim().valid("id", "name", "createdAt").optional().description("name createdAt"),
        sortOrder: celebrate_1.Joi.number().optional(),
        status: celebrate_1.Joi.string().optional().valid(config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.DELETED),
        all: celebrate_1.Joi.boolean().optional().default(false),
    }
});
exports.validatelisting = validatelisting;
const validateAddProductType = (0, celebrate_1.celebrate)({
    body: {
        name: fieldsValidator_1.fieldsValidator.name["!minlength"],
        images: celebrate_1.Joi.array().optional(),
        categoryId: celebrate_1.Joi.string().optional(),
        subCategoryId: celebrate_1.Joi.string().optional()
    }
});
exports.validateAddProductType = validateAddProductType;
const validateEditProductType = (0, celebrate_1.celebrate)({
    body: {
        Id: fieldsValidator_1.fieldsValidator.Id["required"],
        name: fieldsValidator_1.fieldsValidator.name["!minlength"],
        images: celebrate_1.Joi.array().optional(),
        categoryId: celebrate_1.Joi.string().optional(),
        subCategoryId: celebrate_1.Joi.string().optional()
    }
});
exports.validateEditProductType = validateEditProductType;
//# sourceMappingURL=productTypeValidator.js.map