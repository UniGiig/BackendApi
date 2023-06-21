"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.offerDao = exports.OfferDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
const appUtils = require("../../../utils/appUtils");
class OfferDao extends BaseDao_1.BaseDao {
    constructor() {
        super(...arguments);
        /**
         * @description this function is used for get find users order
         */
        this.findUserCoupons = async (params) => {
            let query = {};
            query = { "_id": params.offerId, "usedBy.userId": params.userId };
            return this.findOneLean("offers", query, {}, {});
        };
        /**
         * @description this function is used for add orders completed by users
         */
        this.addUserCoupons = async (params) => {
            let query = {};
            let update = {};
            query._id = params.offerId;
            update["$push"] = {
                usedBy: {
                    "userId": params.userId,
                    "total": 1,
                }
            };
            let options = { new: true };
            return this.findOneAndUpdate("offers", query, update, options);
        };
        /**
         * @description this function is used for update orders completed by user
         */
        this.updateUserCoupons = async (params) => {
            let query = {};
            let update = {};
            query = { "_id": params.offerId, "usedBy.userId": params.userId };
            update["$inc"] = {
                "usedBy.$.total": +1
            };
            return this.updateMany("offers", query, update, {});
        };
        this.deleteOfferUser = async (params) => {
            let query = {};
            let update = {};
            query = { "_id": params.offerId };
            update["$set"] = {
                "userIds": params.userIds
            };
            return this.updateMany("offers", query, update, {});
        };
        this.getNewUserOffer = async () => {
            const aggPipe = [];
            const match = {};
            const currentDate = await appUtils.currentDate();
            match.isVisible = true;
            match.isNewUser = true;
            match.showOfferType = config.CONSTANT.DISCOUNT_USER.SELECTED;
            match.status = config.CONSTANT.STATUS.ACTIVE;
            match.startDate = { "$lte": currentDate };
            match.endDate = { "$gte": currentDate };
            // match.requestedStatus = config.CONSTANT.REQUEST_STATUS.ACCEPT;
            aggPipe.push({ $match: match });
            aggPipe.push({ $project: { offerProducts: 0, storeId: 0, jMartId: 0 } });
            return await this.aggregate("offers", aggPipe, {});
        };
    }
    /**
     * @function getCoupons
     * @description get offers list for user
     */
    async getCoupons(params) {
        const aggPipe = [];
        const match = {};
        const query = [config.CONSTANT.DISCOUNT_USER.ALL];
        if (params.userId) {
            query.push(new mongoose.Types.ObjectId(params.userData.userId));
        }
        const currentDate = await appUtils.currentDate();
        match.isVisible = true;
        match.status = config.CONSTANT.STATUS.ACTIVE;
        match.discountType = { $ne: config.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT };
        match.startDate = { "$lte": currentDate };
        match.endDate = { "$gte": currentDate };
        //match.requestedStatus = config.CONSTANT.REQUEST_STATUS.ACCEPT;
        aggPipe.push({ $match: match });
        aggPipe.push({
            $addFields: {
                userShow: {
                    $cond: { if: { $eq: ["$showOfferType", config.CONSTANT.DISCOUNT_USER.ALL] }, then: [config.CONSTANT.DISCOUNT_USER.ALL], else: "$userIds" }
                }
            }
        });
        aggPipe.push({ $match: { userShow: { $in: query } } });
        aggPipe.push({ $project: { offerProducts: 0, storeId: 0, jMartId: 0 } });
        return await this.aggregate("offers", aggPipe, {});
    }
    /**
     * @function getOffers
     * @description get offers list for Egreen Admin
   */
    async getOffersOnEgreen(params) {
        const aggPipe = [];
        const match = {};
        //match["coupon_Creator"] = config.CONSTANT.ADMIN_TYPE.E_GREEN;
        match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        if (params.jMartId) {
            const jMartId = new mongoose.Types.ObjectId(params.jMartId);
            match["jMartId"] = { $eq: jMartId };
        }
        if (params.storeId) {
            const storeId = new mongoose.Types.ObjectId(params.storeId);
            match["storeId"] = { $eq: storeId };
        }
        if (params.status) {
            match["status"] = { $eq: params.status };
        }
        if (params.discountType) {
            match["discountType"] = params.discountType;
        }
        if (params.searchKey) {
            match["offerTitle"] = { "$regex": params.searchKey, "$options": "-i" };
        }
        if (params.fromDate && !params.toDate) {
            match["endDate"] = { $gte: params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["endDate"] = { $lte: params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["endDate"] = { $gte: params.fromDate, $lte: params.toDate };
        }
        if (params.fromCart && !params.toCart) {
            match["minAmount"] = { $gte: params.fromCart };
        }
        else if (!params.fromCart && params.toCart) {
            match["minAmount"] = { $lte: params.toCart };
        }
        else if (params.fromCart && params.toCart) {
            match["minAmount"] = { $gte: params.fromCart, $lte: params.toCart };
        }
        if (params.fromDiscount && !params.toDiscount) {
            match["maxDiscount"] = { $gte: params.fromDiscount };
        }
        else if (!params.fromDiscount && params.toDiscount) {
            match["maxDiscount"] = { $lte: params.toDiscount };
        }
        else if (params.fromDate && params.toDate) {
            match["maxDiscount"] = { $gte: params.fromDiscount, $lte: params.toDiscount };
        }
        aggPipe.push({ "$match": match });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "startDate") {
                sort = { "startDate": params.sortOrder };
            }
            else if (params.sortBy === "endDate") {
                sort = { "endDate": params.sortOrder };
            }
            else if (params.sortBy === "minCart") {
                sort = { "minAmount": params.sortOrder };
            }
            else if (params.sortBy === "maxDiscount") {
                sort = { "maxDiscount": params.sortOrder };
            }
            else {
                sort = { "created": -1 };
            }
            aggPipe.push({ "$sort": sort });
        }
        return await this.paginateWithNextHit("offers", aggPipe, params.limit, params.pageNo);
    }
    async getOfferProduct(params) {
        return await this.findOne("products", { _id: params.productId }, {}, {}, {});
    }
    async updateStoreProductOffer(params, storeProductId) {
        const query = {};
        const update = {};
        query._id = new mongoose.Types.ObjectId(storeProductId);
        update.offerPrice = params.offerPrice;
        update.offerDiscount = params.offerDiscount;
        return await this.updateOne("products", query, update, {});
    }
    /**
     * @function getOffersOnJmart
     * @description get offers list for Jmart Admin
    */
    async getOffersOnJmart(params) {
        const aggPipe = [];
        const match = {};
        match["$or"] = [{ entityId: { $eq: new mongoose.Types.ObjectId(params.entityId) } }, { jMartId: { $eq: new mongoose.Types.ObjectId(params.entityId) } }];
        // match["requestedStatus"] = { $eq: config.CONSTANT.REQUEST_STATUS.ACCEPT };
        match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        if (params.storeId) {
            const storeId = new mongoose.Types.ObjectId(params.storeId);
            match["storeId"] = { $eq: storeId };
        }
        if (params.status) {
            match["status"] = { $eq: params.status };
        }
        if (params.discountType) {
            match["discountType"] = { $eq: params.discountType };
        }
        if (params.searchKey) {
            match["offerTitle"] = { "$regex": params.searchKey, "$options": "-i" };
        }
        if (params.fromDate && !params.toDate) {
            match["endDate"] = { $gte: params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["endDate"] = { $lte: params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["endDate"] = { $gte: params.fromDate, $lte: params.toDate };
        }
        if (params.validFrom && !params.validTo) {
            match["startDate"] = { $gte: params.validFrom };
        }
        else if (!params.validFrom && params.validTo) {
            match["endDate"] = { $lte: params.validTo };
        }
        else if (params.validFrom && params.validTo) {
            match["startDate"] = { $gte: params.validFrom };
            match["endDate"] = { $lte: params.validTo };
        }
        if (params.fromCart && !params.toCart) {
            match["minAmount"] = { $gte: params.fromCart };
        }
        else if (!params.fromCart && params.toCart) {
            match["minAmount"] = { $lte: params.toCart };
        }
        else if (params.fromCart && params.toCart) {
            match["minAmount"] = { $gte: params.fromCart, $lte: params.toCart };
        }
        if (params.fromDiscount && !params.toDiscount) {
            match["maxDiscount"] = { $gte: params.fromDiscount };
        }
        else if (!params.fromDiscount && params.toDiscount) {
            match["maxDiscount"] = { $lte: params.toDiscount };
        }
        else if (params.fromDiscount && params.toDiscount) {
            match["maxDiscount"] = { $gte: params.fromDiscount, $lte: params.toDiscount };
        }
        aggPipe.push({ "$match": match });
        const project = {
            couponCode: 1,
            offerTitle: 1,
            details: 1,
            startDate: 1,
            endDate: 1,
            minAmount: 1,
            discount: 1,
            maxDiscount: 1,
            totalRedemption: 1,
            userCodeLimit: 1,
            discountType: 1,
            showOfferType: 1,
            status: 1,
            coupon_Creator: 1,
            created: 1,
            isNewUser: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "startDate") {
                sort = { "startDate": params.sortOrder };
            }
            else if (params.sortBy === "endDate") {
                sort = { "endDate": params.sortOrder };
            }
            else if (params.sortBy === "minCart") {
                sort = { "minAmount": params.sortOrder };
            }
            else if (params.sortBy === "maxDiscount") {
                sort = { "maxDiscount": params.sortOrder };
            }
            else if (params.sortBy === "name") {
                sort = { "offerTitle": params.sortOrder };
            }
            else {
                sort = { "created": -1 };
            }
            aggPipe.push({ "$sort": sort });
        }
        return await this.paginateWithNextHit("offers", aggPipe, params.limit, params.pageNo);
    }
    /**
     * @function offersRequestHistoryJmart
     * @description get history of offers list for Jmart
    */
    async offersRequestHistoryJmart(params) {
        const aggPipe = [];
        const match = {};
        // match["coupon_Creator"] = config.CONSTANT.ADMIN_TYPE.J_MART;
        match["entityId"] = new mongoose.Types.ObjectId(params.entityId);
        if (params.requestedStatus) {
            match["requestedStatus"] = { $eq: params.requestedStatus };
        }
        if (params.storeId) {
            const storeId = new mongoose.Types.ObjectId(params.storeId);
            match["storeId"] = { $eq: storeId };
        }
        if (params.status) {
            match["status"] = { $eq: params.status };
        }
        if (params.discountType) {
            match["discountType"] = { $eq: params.discountType };
        }
        if (params.searchKey) {
            match["offerTitle"] = { "$regex": params.searchKey, "$options": "-i" };
        }
        if (params.fromDate && !params.toDate) {
            match["endDate"] = { $gte: params.fromDate };
        }
        else if (!params.fromDate && params.toDate) {
            match["endDate"] = { $lte: params.toDate };
        }
        else if (params.fromDate && params.toDate) {
            match["endDate"] = { $gte: params.fromDate, $lte: params.toDate };
        }
        if (params.fromCart && !params.toCart) {
            match["minAmount"] = { $gte: params.fromCart };
        }
        else if (!params.fromCart && params.toCart) {
            match["minAmount"] = { $lte: params.toCart };
        }
        else if (params.fromCart && params.toCart) {
            match["minAmount"] = { $gte: params.fromCart, $lte: params.toCart };
        }
        if (params.fromDiscount && !params.toDiscount) {
            match["maxDiscount"] = { $gte: params.fromDiscount };
        }
        else if (!params.fromDiscount && params.toDiscount) {
            match["maxDiscount"] = { $lte: params.toDiscount };
        }
        else if (params.fromDiscount && params.toDiscount) {
            match["maxDiscount"] = { $gte: params.fromDiscount, $lte: params.toDiscount };
        }
        aggPipe.push({ "$match": match });
        let sort = {};
        if (params.sortBy && params.sortOrder) {
            if (params.sortBy === "startDate") {
                sort = { "startDate": params.sortOrder };
            }
            else if (params.sortBy === "endDate") {
                sort = { "endDate": params.sortOrder };
            }
            else if (params.sortBy === "minCart") {
                sort = { "minAmount": params.sortOrder };
            }
            else if (params.sortBy === "maxDiscount") {
                sort = { "maxDiscount": params.sortOrder };
            }
            else {
                sort = { [params.sortBy]: params.sortOrder };
            }
            aggPipe.push({ "$sort": sort });
        }
        return await this.paginateWithNextHit("offers", aggPipe, params.limit, params.pageNo);
    }
    /**
     * @function couponProducts
     * @description get couponProducts for user
     */
    async couponProducts(params) {
        const currentDate = await appUtils.currentDate();
        let aggPipe = [];
        let match = {
            $and: [
                { storeId: new mongoose.Types.ObjectId(params.storeId) },
                { status: config.CONSTANT.STATUS.ACTIVE },
                { startDate: { "$lte": currentDate } },
                { endDate: { "$gte": currentDate } },
                { discountType: config.CONSTANT.DISCOUNT_TYPE.ONE_RUPEES_PRODUCT },
                // { requestedStatus: config.CONSTANT.REQUEST_STATUS.ACCEPT },
                { offerProducts: { $exists: true } },
                { minAmount: { $lte: params.price } },
            ]
        };
        aggPipe.push({ $match: match });
        aggPipe.push({ $replaceRoot: { newRoot: { $mergeObjects: ["$offerProducts", "$$ROOT"] } } });
        aggPipe.push({ $sort: { minAmount: -1 } });
        aggPipe.push({ $limit: 1 });
        aggPipe.push({ $addFields: { "storeId": params.storeId } });
        aggPipe.push({ $project: { offerProducts: 0, jMartId: 0 } });
        return await this.aggregate("offers", aggPipe, {});
    }
    // async getOfferProduct(params) {
    // 	return await this.findOne("storeproducts", { productId: params.productId, storeId: params.storeId }, {}, {}, {});
    // }
    async getProductsInOffer(params) {
        return await this.findOneLean("offers", { storeId: params.storeId, productIds: { $in: params.productIds } }, {}, {});
    }
    async getProductsInOfferExcept(params) {
        return await this.findOneLean("offers", { _id: { $ne: params.Id }, storeId: params.storeId, productIds: { $in: params.productIds } }, {}, {});
    }
    // async updateStoreProductOffer(params, storeProductId) {
    // 	const query: any = {};
    // 	const update: any = {};
    // 	query._id = new mongoose.Types.ObjectId(storeProductId);
    // 	update.offerPrice = params.offerPrice;
    // 	update.offerDiscount = params.offerDiscount;
    // 	return await this.updateOne("storeproducts", query, update, {});
    // }
    /**
     * @function createOfferOnEgreen
     * @description create offer for user
     */
    async createOfferOnEgreen(params) {
        //params.coupon_Creator = config.CONSTANT.ADMIN_TYPE.E_GREEN;
        params.created = new Date().getTime();
        return await this.save("offers", params);
    }
    /**
     * @function OfferDetails
     * @description offer details
     */
    async offerDetails(params) {
        return await this.findOneLean("offers", { _id: new mongoose.Types.ObjectId(params.Id) }, {}, {});
    }
    async offerDetailsTodelete(params) {
        const aggregation = [];
        aggregation.push({ $match: { _id: new mongoose.Types.ObjectId(params.offerId) } });
        aggregation.push({
            $project: {
                users: {
                    $filter: {
                        input: "$userIds",
                        as: "id",
                        cond: {
                            $ne: ["$$id", new mongoose.Types.ObjectId(params.userId)]
                        }
                    }
                }
            }
        });
        return await this.aggregate("offers", aggregation, {});
    }
    async getProductDetails(params) {
        return await this.findLean("products", { _id: { $in: params.productIds } }, {}, {});
    }
    // async getStoreDetail(params) {
    // 	return await this.findLean("stores", { _id: params.productStoreId }, {}, {});
    // }
    // async getStoreDetails(params) {
    // 	return await this.findLean("stores", { _id: { $in: params.storeId } }, {}, {});
    // }
    /**
     * @function editOffer
     * @description edit offer
     */
    async editOffer(payload) {
        console.log(payload);
        const query = {};
        query["_id"] = new mongoose.Types.ObjectId(payload.Id);
        delete payload.Id;
        const storeId = payload.storeId;
        if (payload.storeId && !Array.isArray(storeId)) {
            payload.productStoreId = payload.storeId.toString();
        }
        const update = {};
        update["$set"] = payload;
        return await this.findOneAndUpdate("offers", query, update, {});
    }
    async editOfferAddNewUser(params) {
        const query = {};
        query["_id"] = new mongoose.Types.ObjectId(params.Id);
        const update = {};
        update["$set"] = { userIds: params.userIds };
        return await this.findOneAndUpdate("offers", query, update, {});
    }
    /**
     * @function findOfferById
     * @description this function is user to verify offer
     * @params offerId, price
     */
    async findOfferById(params) {
        const currentDate = await appUtils.currentDate();
        const query = {};
        query._id = params.offerId;
        query.startDate = { "$lte": currentDate };
        query.endDate = { "$gte": currentDate };
        return await this.findOneLean("offers", query, { minAmount: 1, discountType: 1, discount: 1, maxDiscount: 1, isNewUser: 1, userCodeLimit: 1, usedBy: { $elemMatch: { userId: new mongoose.Types.ObjectId(params.userId) } } }, {});
    }
    /**
     * @function findOfferById
     * @description this function is user to verify offer
     * @params offerId, price
     */
    async findUserOfferById(params) {
        const currentDate = await appUtils.currentDate();
        const query = {};
        query._id = params.offerId;
        // query.offerOn = { $in: [config.CONSTANT.OFFER_TYPE.ONLINE] };
        query.startDate = { "$lte": currentDate };
        query.endDate = { "$gte": currentDate };
        return await this.findOneLean("offers", query, { minAmount: 1, isNewUser: 1, discountType: 1, discount: 1, maxDiscount: 1, userCodeLimit: 1, usedBy: { $elemMatch: { userId: new mongoose.Types.ObjectId(params.userId) } } }, {});
    }
    async findAddedUsersInOffer(params, offer) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (offer.userIds) {
            match["_id"] = { $in: offer.userIds };
        }
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
                { "email": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (status) {
            match["$and"] = [{ status: status }, { status: { "$ne": config.CONSTANT.STATUS.DELETED } }];
        }
        else {
            match.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (fromDate && !toDate) {
            match.created = { "$gte": fromDate };
        }
        if (toDate && !fromDate) {
            match.created = { "$lte": toDate };
        }
        if (fromDate && toDate) {
            match.created = { "$gte": fromDate, "$lte": toDate };
        }
        aggPipe.push({ "$match": match });
        let project = {
            _id: 1, name: 1, email: 1, countryCode: 1, mobileNo: 1, dob: 1, gender: 1,
            created: 1, status: 1, isNewUser: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
            }
            else if (sortBy === "dob") {
                sort = { "dob": sortOrder };
            }
            else {
                sort = { "created": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginateWithNextHit("users", aggPipe, limit, pageNo);
    }
    async findNonAddedUsersInOffer(params, offer) {
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (offer.userIds && offer.userIds.length > 0) {
            match["_id"] = { $nin: offer.userIds };
        }
        if (searchKey) {
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
                { "email": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (status) {
            match["$and"] = [{ status: status }, { status: { "$ne": config.CONSTANT.STATUS.DELETED } }];
        }
        else {
            match.status = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (fromDate && !toDate) {
            match.created = { "$gte": fromDate };
        }
        if (toDate && !fromDate) {
            match.created = { "$lte": toDate };
        }
        if (fromDate && toDate) {
            match.created = { "$gte": fromDate, "$lte": toDate };
        }
        aggPipe.push({ "$match": match });
        let project = {
            _id: 1, name: 1, email: 1, countryCode: 1, mobileNo: 1, dob: 1, gender: 1,
            created: 1, status: 1, isNewUser: 1
        };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
            }
            else if (sortBy === "dob") {
                sort = { "dob": sortOrder };
            }
            else {
                sort = { "created": sortOrder };
            }
        }
        else {
            sort = { "created": -1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginateWithNextHit("users", aggPipe, limit, pageNo);
    }
    async findOfferDetails(params) {
        const query = {};
        query._id = params.offerId;
        return await this.findOneLean("offers", query, {}, {});
    }
    async findHawkerOfferById(params) {
        const currentDate = await appUtils.currentDate();
        const query = {};
        const project = {};
        query.couponCode = params.couponCode;
        //query.offerOn = { $in: [config.CONSTANT.OFFER_TYPE.HAWKER] };
        if (params.offerUserId) {
            query.userIds = { $in: [params.offerUserId] };
        }
        query.startDate = { "$lte": currentDate };
        query.endDate = { "$gte": currentDate };
        project.minAmount = 1;
        project.discountType = 1;
        project.discount = 1;
        project.offerTitle = 1;
        project.details = 1;
        project.isNewUser = 1;
        project.maxDiscount = 1;
        project.userCodeLimit = 1;
        if (params.offerUserId) {
            project.usedBy = { $elemMatch: { userId: new mongoose.Types.ObjectId(params.offerUserId) } };
        }
        return await this.findOneLean("offers", query, project, {});
    }
    /**
      * @function jmartOfferCreation
    * @description this function is used for creating the offers in jmart
     */
    async jmartOfferCreation(params) {
        //params.coupon_Creator = config.CONSTANT.ADMIN_TYPE.J_MART;
        //params.requestedStatus = config.CONSTANT.REQUEST_STATUS.ACCEPT;
        params.created = new Date().getTime();
        const storeId = params.storeId;
        if (params.storeId && !Array.isArray(storeId)) {
            params.productStoreId = params.storeId.toString();
        }
        return await this.save("offers", params);
    }
    /**
   * @function offersApprovalInEgreen
   * @description this function is used for creating the offers in jmart
   */
    async offersApprovalInEgreen(params) {
        const query = {};
        query["_id"] = new mongoose.Types.ObjectId(params.Id);
        console.log(params);
        const update = {};
        update["$set"] = { "requestedStatus": params.requestedStatus };
        return await this.findOneAndUpdate("offers", query, update, {});
    }
    /**
   * @function chnageOfferStatus
   * @description this function is used for chnaging the status of offers
   */
    async changeOfferStatus(params) {
        const query = {};
        query["_id"] = new mongoose.Types.ObjectId(params.Id);
        const update = {};
        update["$set"] = { "status": params.status };
        return await this.findOneAndUpdate("offers", query, update, {});
    }
}
exports.OfferDao = OfferDao;
exports.offerDao = new OfferDao();
//# sourceMappingURL=offerDao.js.map