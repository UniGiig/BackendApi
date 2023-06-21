"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = void 0;
const config = require("../../../config");
const productTypeConstant = require("./categoryConstant");
const categoryDao_1 = require("./categoryDao");
/**
 * @function list
 * @description product Listing with pagination,
 * @author App Contrivance.
 */
const list = async function (params) {
    try {
        const step1 = await categoryDao_1.categoryDao.categoryList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const subCategorylist = async function (params) {
    try {
        const step1 = await categoryDao_1.categoryDao.subCategoryList(params);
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
        const step1 = await categoryDao_1.categoryDao.addCategory(params);
        return productTypeConstant.MESSAGES.SUCCESS.CATEGORY_ADDED(step1);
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
const edit = async function (params) {
    try {
        const step1 = await categoryDao_1.categoryDao.updateCategory(params);
        return productTypeConstant.MESSAGES.SUCCESS.CATEGORY_UPDATED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function Detail
 * @description Category Detail,
 * @author App Contrivance.
 */
const detail = async function (params, tokenData) {
    try {
        const details = await categoryDao_1.categoryDao.getCategoryDetail(params);
        return productTypeConstant.MESSAGES.SUCCESS.RESPONSE(details);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const deleteCategory = async function (params, tokenData) {
    try {
        const details = await categoryDao_1.categoryDao.deleteCategory(params);
        return productTypeConstant.MESSAGES.SUCCESS.RESPONSE(details);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const userCategoryList = async function (params) {
    try {
        const step1 = await categoryDao_1.categoryDao.listForUser(params);
        return productTypeConstant.MESSAGES.SUCCESS.RESPONSE(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.categoryController = {
    list,
    add,
    edit,
    detail,
    deleteCategory,
    subCategorylist,
    userCategoryList
};
//# sourceMappingURL=categoryController.js.map