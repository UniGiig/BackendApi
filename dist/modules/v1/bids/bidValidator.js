"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateWarehouseWaste = exports.validateStoreStockup = exports.validateBulkUpload = exports.validateId = exports.validateEditProduct = exports.validateProductDetails = exports.validateNearStoreProducts = exports.validateUserProducts = exports.validateUserlisting = exports.validateAddBid = exports.validatelisting = void 0;
const config = require("../../../config");
const fieldsValidator_1 = require("../../../utils/fieldsValidator");
const constant_1 = require("../../../config/constant");
const celebrate_1 = require("celebrate");
const validatelisting = (0, celebrate_1.celebrate)({
    query: {
        fromDate: fieldsValidator_1.fieldsValidator.fromDate,
        toDate: fieldsValidator_1.fieldsValidator.toDate,
        productType: celebrate_1.Joi.string().optional(),
        category: celebrate_1.Joi.string().optional(),
        userId: celebrate_1.Joi.string().optional(),
        isAuction: celebrate_1.Joi.boolean().optional(),
        isDealOfTheDay: celebrate_1.Joi.boolean().optional(),
        pageNo: fieldsValidator_1.fieldsValidator.pageNo,
        limit: fieldsValidator_1.fieldsValidator.limit,
        searchKey: celebrate_1.Joi.string().optional().allow("").description("Search by Product Name"),
        sortBy: celebrate_1.Joi.string().trim().valid("id", "productName", "wasteQuantity", "returnQuantity", "totalProducts", "created", "productNo", "quantity", "productType", "createdAt", "price").optional().description("productName, productType, price, createdAt"),
        sortOrder: celebrate_1.Joi.number().optional(),
        status: celebrate_1.Joi.string().optional().valid(config.CONSTANT.STATUS.IN_STOCK, config.CONSTANT.STATUS.OUT_STOCK),
        all: celebrate_1.Joi.boolean().optional().default(false),
    }
});
exports.validatelisting = validatelisting;
const validateAddBid = (0, celebrate_1.celebrate)({
    body: {
        Id: celebrate_1.Joi.string().optional(),
        productId: celebrate_1.Joi.string().trim().required(),
        bidAmount: celebrate_1.Joi.number().required()
    }
});
exports.validateAddBid = validateAddBid;
const validateUserProducts = (0, celebrate_1.celebrate)({
    query: {
        hawkerId: fieldsValidator_1.fieldsValidator.hawkerId["required"]
    }
});
exports.validateUserProducts = validateUserProducts;
const validateUserlisting = (0, celebrate_1.celebrate)({
    query: {
        hawkerId: fieldsValidator_1.fieldsValidator.hawkerId["required"]
    }
});
exports.validateUserlisting = validateUserlisting;
const validateNearStoreProducts = (0, celebrate_1.celebrate)({
    query: {
        userId: celebrate_1.Joi.string().trim().allow("").default("").optional(),
        latitude: celebrate_1.Joi.number().unsafe().default(0).optional(),
        longitude: celebrate_1.Joi.number().unsafe().default(0).optional(),
        pincode: celebrate_1.Joi.number().default(0).optional(),
        search: celebrate_1.Joi.string().trim().allow("").default("").optional(),
        minPrice: celebrate_1.Joi.number().optional(),
        maxPrice: celebrate_1.Joi.number().optional(),
        sortBy: celebrate_1.Joi.string().trim().lowercase().valid("Price").optional().description("order by price"),
        sortOrder: celebrate_1.Joi.number().optional().description("1 asc and -1 desc"),
    }
});
exports.validateNearStoreProducts = validateNearStoreProducts;
const validateProductDetails = (0, celebrate_1.celebrate)({
    query: {
        productId: fieldsValidator_1.fieldsValidator.productId,
        storeId: fieldsValidator_1.fieldsValidator.storeId,
        userId: fieldsValidator_1.fieldsValidator.userId["optional"]
    }
});
exports.validateProductDetails = validateProductDetails;
const validateEditProduct = (0, celebrate_1.celebrate)({
    query: {
        Id: fieldsValidator_1.fieldsValidator.Id["required"],
        productName: fieldsValidator_1.fieldsValidator.name["!minlength"],
        category: celebrate_1.Joi.string().trim().optional(),
        productType: celebrate_1.Joi.string().optional(),
        priceType: celebrate_1.Joi.string().trim().required().valid(config.CONSTANT.PRICE_TYPE.PER_GM, config.CONSTANT.PRICE_TYPE.PER_KG, config.CONSTANT.PRICE_TYPE.PER_PIECE).description("Per KG => perKg , Per GM=> perGm"),
        images: celebrate_1.Joi.array().optional(),
        price: celebrate_1.Joi.number().optional(),
        priceGroupA: celebrate_1.Joi.number().optional(),
        priceGroupB: celebrate_1.Joi.number().optional(),
        priceGroupC: celebrate_1.Joi.number().optional(),
        discount: celebrate_1.Joi.number().min(0).max(100).default(0).optional(),
        packagingSize: celebrate_1.Joi.array().optional().items(celebrate_1.Joi.object({
            id: celebrate_1.Joi.number().optional(),
            unit: celebrate_1.Joi.string().optional(),
            packSize: celebrate_1.Joi.number().optional()
        })),
        stock: celebrate_1.Joi.number().optional(),
        threshold: celebrate_1.Joi.number().default(0).optional(),
        description: celebrate_1.Joi.string().optional(),
        benefit: celebrate_1.Joi.string().optional(),
        howToUse: celebrate_1.Joi.string().optional(),
        //Deal Of the Day
        isDealOfTheDay: celebrate_1.Joi.boolean().default(false).optional(),
        dealStartTime: celebrate_1.Joi.date().optional(),
        dealEndTime: celebrate_1.Joi.date().optional(),
        offerPrice: celebrate_1.Joi.number().min(0).default(0).optional(),
        //Auction Details
        bidStartDate: celebrate_1.Joi.date().optional(),
        bidEndDate: celebrate_1.Joi.date().optional(),
        minimumBidAmount: celebrate_1.Joi.number().default(0).optional(),
        countryOfOrigin: celebrate_1.Joi.string().optional(),
        weight: celebrate_1.Joi.string().optional(),
        packedBy: celebrate_1.Joi.string().optional(),
        shelfLife: celebrate_1.Joi.string().optional(),
        expiryDate: celebrate_1.Joi.string().optional(),
        mrp: celebrate_1.Joi.string().optional(),
        condition: celebrate_1.Joi.string().optional(),
        brand: celebrate_1.Joi.object({
            brandId: celebrate_1.Joi.string().allow().trim().regex(constant_1.CONSTANT.REGEX.MONGO_ID).optional(),
            name: celebrate_1.Joi.string().allow("").trim().default("").optional()
        }).optional()
    }
});
exports.validateEditProduct = validateEditProduct;
const validateId = (0, celebrate_1.celebrate)({
    query: {
        Id: fieldsValidator_1.fieldsValidator.Id["required"]
    }
});
exports.validateId = validateId;
const validateBulkUpload = (0, celebrate_1.celebrate)({
    query: {
        excelsheet: celebrate_1.Joi.any().meta({ swaggerType: "file" }).required()
    }
});
exports.validateBulkUpload = validateBulkUpload;
// const validateHawkerProductList = Joi.object({
// 	saleType: Joi.string().valid(config.CONSTANT.RETAIL_SALE_TYPE.HAWKER, config.CONSTANT.RETAIL_SALE_TYPE.STORE).default(config.CONSTANT.RETAIL_SALE_TYPE.HAWKER).optional()
// });
const validateStoreStockup = (0, celebrate_1.celebrate)({
    query: {
        product: celebrate_1.Joi.array().required().items(celebrate_1.Joi.object({
            productId: celebrate_1.Joi.string().required(),
            quantity: celebrate_1.Joi.number().required(),
            quantityType: celebrate_1.Joi.string().valid(...Object.values(config.CONSTANT.PRICE_TYPE)).required()
        })),
        storeId: celebrate_1.Joi.string().required(),
    }
});
exports.validateStoreStockup = validateStoreStockup;
const validateWarehouseWaste = (0, celebrate_1.celebrate)({
    query: {
        product: celebrate_1.Joi.array().required().items(celebrate_1.Joi.object({
            productId: celebrate_1.Joi.string().required(),
            waste: celebrate_1.Joi.number().optional(),
            wasteType: celebrate_1.Joi.string().valid(...Object.values(config.CONSTANT.PRICE_TYPE)).optional(),
            short: celebrate_1.Joi.number().optional(),
            shortType: celebrate_1.Joi.string().valid(...Object.values(config.CONSTANT.PRICE_TYPE)).optional(),
        })),
    }
});
exports.validateWarehouseWaste = validateWarehouseWaste;
//# sourceMappingURL=bidValidator.js.map