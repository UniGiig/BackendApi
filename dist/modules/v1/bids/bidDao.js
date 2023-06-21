"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bidDao = exports.BidDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
class BidDao extends BaseDao_1.BaseDao {
    /**
     * @function Add Product
     */
    async addBid(params) {
        try {
            console.log(params);
            params.bidTime = new Date().getTime();
            return await this.save("bids", params);
        }
        catch (err) {
            return err;
        }
    }
    async updateBid(params) {
        try {
            params.bidTime = new Date().getTime();
            return await this.findOneAndUpdate("bids", { _id: params.Id }, params, {});
        }
        catch (err) {
            return err;
        }
    }
    async getProductBidList(params) {
        try {
            const pipeline = [];
            pipeline.push({ $match: {
                    productId: new mongoose.Types.ObjectId(params.productId)
                } });
            pipeline.push({ $sort: {
                    bidAmount: -1
                } });
            return await this.aggregate("bids", pipeline, {});
        }
        catch (err) {
            return err;
        }
    }
    /**
     * @function product details
     */
    async bidDetails(params) {
        const query = {};
        query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        return await this.findOne("bids", query, {}, {}, {});
    }
    async bidList(params) {
        if (params.all) {
            return await this.find("bids", {}, {}, {}, { "productName": 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, sortBy, isAuction, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (status) {
            match["status"] = { "$eq": status };
        }
        if (isAuction == true) {
            match["isAuction"] = { "$eq": isAuction };
        }
        else if (isAuction == false) {
            match["isAuction"] = { "$eq": false };
        }
        if (searchKey) {
            searchKey = searchKey.replace(/[-[\]{}()*+?.,\\/^$|#\s]/g, "\\$&");
            match["$or"] = [
                { "productName": { "$regex": searchKey, "$options": "-i" } },
                { "productId": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (fromDate && !toDate) {
            match["createdAt"] = { "$gte": new Date(fromDate) };
        }
        else if (!fromDate && toDate) {
            match["createdAt"] = { "$lte": new Date(toDate) };
        }
        else if (fromDate && toDate) {
            match["createdAt"] = { "$gte": new Date(fromDate), "$lte": new Date(toDate) };
        }
        aggPipe.push({ "$match": match });
        // let project = {
        // 	_id: 1,
        // 	sno: 1,
        // 	productId: 1,
        // 	productName: 1,
        // 	productType: 1,
        // 	price: 1,
        // 	priceType: 1, 
        // 	images: 1, 
        // 	threshold: 1, 
        // 	stock: 1, 
        // 	packagingSize: 1,
        // 	status: 1, 
        // 	createdAt: 1, 
        // 	quantity: 1
        // };
        // aggPipe.push({ "$project": project });
        let lookup = {
            from: "product_types",
            localField: "category",
            foreignField: "_id",
            as: "product_types"
        };
        aggPipe.push({ $lookup: lookup });
        aggPipe.push({
            $unwind: {
                path: "$product_types",
                preserveNullAndEmptyArrays: true
            }
        });
        aggPipe.push({
            $lookup: {
                from: "categories",
                localField: "category",
                foreignField: "_id",
                as: "category"
            }
        });
        aggPipe.push({
            $unwind: {
                path: "$category",
                preserveNullAndEmptyArrays: true
            }
        });
        aggPipe.push({
            $addFields: {
                category: { $ifNull: ['$category.name', '$product_types.name'] }
            }
        });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "productName") {
                sort = { "productName": sortOrder };
            }
            else if (sortBy === "ProductType") {
                sort = { "productType": sortOrder };
            }
            else if (sortBy === "createdAt") {
                sort = { "createdAt": sortOrder };
            }
            else {
                sort = { "price": sortOrder };
            }
        }
        else {
            sort = { "productName": 1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginate("bids", aggPipe, limit, pageNo);
    }
    async userBids(params) {
        let paginate = {};
        paginate.limit = 15;
        paginate.skip = 0;
        return await this.find("bids", {}, {}, {}, {}, paginate, {});
    }
    async validatebidstock(product) {
        try {
            for (let i of product) {
                let quantity = i.quantity;
                if (i.quantityType === config.CONSTANT.PRICE_TYPE.PER_KG) {
                    quantity = quantity * 1000;
                }
                const productQuantity = await this.findOne("bids", { _id: new mongoose.Types.ObjectId(i.productId) }, { quantity: 1 }, {}, {});
                if (productQuantity.quantity < quantity) {
                    return Promise.reject("Product Quantity is less than the stock quantity");
                }
            }
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.BidDao = BidDao;
exports.bidDao = new BidDao();
//# sourceMappingURL=bidDao.js.map