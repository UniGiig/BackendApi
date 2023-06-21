"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bidController = void 0;
const config = require("../../../config");
const bidConstant = require("./bidConstant");
const bidDao_1 = require("./bidDao");
const product_1 = require("../product");
/**
 * @function add
 * @description Add Product,
 * @author App Contrivance.
 */
const add = async function (params, tokenData) {
    try {
        params.userId = tokenData.userId;
        const productDetails = await product_1.productDao.productDetails({ Id: params.productId });
        if (!productDetails) {
            return Promise.reject(bidConstant.MESSAGES.ERROR.PRODUCT_NOT_FOUND);
        }
        if (!productDetails.isAuction) {
            return Promise.reject(bidConstant.MESSAGES.ERROR.NOT_AUCTION_PRODUCT);
        }
        if (productDetails.minimumBidAmount >= params.bidAmount) {
            return Promise.reject(bidConstant.MESSAGES.ERROR.INVAILID_BID_PRICE);
        }
        const bidsList = await bidDao_1.bidDao.getProductBidList(params);
        if (bidsList.length > 0 && bidsList[0].bidAmount >= params.bidAmount) {
            return Promise.reject(bidConstant.MESSAGES.ERROR.MINIMUM_BID_AMOUNT(bidsList[0].bidAmount));
        }
        const step1 = await bidDao_1.bidDao.addBid(params);
        return bidConstant.MESSAGES.SUCCESS.BID_ADDED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const updateBid = async function (params, tokenData) {
    try {
        params.userId = tokenData.userId;
        const step1 = await bidDao_1.bidDao.updateBid(params);
        return bidConstant.MESSAGES.SUCCESS.BID_ADDED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function list
 * @description product Listing with pagination,
 * @author App Contrivance.
 */
const list = async function (params) {
    try {
        const step1 = await bidDao_1.bidDao.bidList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function productDetail
 * @description product Details,
 * @author App Contrivance.
 */
const bidDetailAdmin = async function (params, tokenData) {
    try {
        const step1 = await bidDao_1.bidDao.bidDetails(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function list
 * @description product Listing for user and hawker,
 * @author App Contrivance.
 */
const products = async function (params) {
    try {
        const step1 = await bidDao_1.bidDao.bidList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function products
 * @description User Products
 */
const userBids = async (params) => {
    try {
        const step1 = await bidDao_1.bidDao.userBids(params);
        return config.MESSAGES.SUCCESS.DEFAULT({ "products": step1 });
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function JmartProductlist
 * @description product Listing on Jmart,
 * @author App Contrivance.
 */
const productlist = async (params, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // } else {
        let step1 = await bidDao_1.bidDao.bidList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
        // }
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function productDetails
 * @description get product details,
 * @parameter product id.
 */
const bidDetails = async (params) => {
    try {
        const details = await bidDao_1.bidDao.bidDetails(params);
        return config.MESSAGES.SUCCESS.DEFAULT(details);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.bidController = {
    list,
    add,
    updateBid,
    productlist,
    products,
    userBids,
    bidDetails,
    bidDetailAdmin
};
//# sourceMappingURL=bidController.js.map