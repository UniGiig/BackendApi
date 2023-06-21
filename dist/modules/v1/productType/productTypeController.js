"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productTypeController = void 0;
const config = require("../../../config");
const productTypeConstant = require("./productTypeConstant");
const productTypeDao_1 = require("./productTypeDao");
/**
 * @function list
 * @description product Listing with pagination,
 * @author App Contrivance.
 */
const list = async function (params) {
    try {
        const step1 = await productTypeDao_1.productTypeDao.productTypeList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function add
 * @description Add Product,
 * @author App Contrivance.
 */
const add = async function (params, tokenData) {
    try {
        const step1 = await productTypeDao_1.productTypeDao.addProductType(params);
        return productTypeConstant.MESSAGES.SUCCESS.PRODUCT_TYPE_ADDED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function Edit
 * @description Edit Product,
 * @author App Contrivance.
 */
const edit = async function (params, tokenData) {
    try {
        const step1 = await productTypeDao_1.productTypeDao.productUpdate(params);
        return productTypeConstant.MESSAGES.SUCCESS.PRODUCT_TYPE_UPDATED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function Detail
 * @description Product Detail,
 * @author App Contrivance.
 */
const detail = async function (params, tokenData) {
    try {
        const details = await productTypeDao_1.productTypeDao.getProductDetail(params);
        return productTypeConstant.MESSAGES.SUCCESS.RESPONSE(details);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const userTypesList = async function (params) {
    try {
        const step1 = await productTypeDao_1.productTypeDao.userProductTypesList(params);
        return productTypeConstant.MESSAGES.SUCCESS.RESPONSE(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.productTypeController = {
    list,
    add,
    edit,
    detail,
    userTypesList
};
//# sourceMappingURL=productTypeController.js.map