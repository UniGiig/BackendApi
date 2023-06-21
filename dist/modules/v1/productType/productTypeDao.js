"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productTypeDao = exports.ProductTypeDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const mongoose = require("mongoose");
const productTypeConstant = require("./productTypeConstant");
class ProductTypeDao extends BaseDao_1.BaseDao {
    /**
     * @function Add Product
     */
    async addProductType(params) {
        try {
            const isExists = await this.findOne("product_types", { name_lowecase: params.name.toLowerCase() }, { _id: 1 }, {}, {});
            if (isExists) {
                return Promise.reject(productTypeConstant.MESSAGES.ERROR.PRODUCT_TYPE_ALREADY_EXIST);
            }
            params.name_lowecase = params.name.toLowerCase();
            return await this.save("product_types", params);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async productTypeList(params) {
        if (params.all) {
            return await this.find("product_types", {}, {}, {}, { "productName": 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (status) {
            match["status"] = { "$eq": status };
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
        let project = { _id: 1, sno: 1, name: 1, image: 1, status: 1, categoryId: 1, subCategoryId: 1, subCategory: 1, createdAt: 1 };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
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
            sort = { "name": 1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginate("product_types", aggPipe, limit, pageNo);
    }
    async productUpdate(params) {
        const query = {};
        query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        const productDetail = await this.findOne("product_types", query, { price: 1 }, {}, {});
        const update = {};
        update["$set"] = params;
        await this.updateOne("product_types", query, update, {});
    }
    async getProductDetail(params) {
        return this.findOneLean("product_types", { _id: params.Id }, {}, {});
    }
    async userProductTypesList(params) {
        if (params.all) {
            return await this.find("product_types", {}, {}, {}, { name: 1, status: 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, categoryId, subCategoryId, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (status) {
            match["status"] = { "$eq": status };
        }
        if (categoryId) {
            match["categoryId"] = { "$eq": new mongoose.Types.ObjectId(categoryId) };
        }
        if (subCategoryId) {
            match["subCategoryId"] = { "$eq": new mongoose.Types.ObjectId(subCategoryId) };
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
        aggPipe.push({
            "$lookup": {
                from: "product_types",
                let: { categoryId: "$subCategoryId" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$_id", "$$categoryId"] }
                                ]
                            }
                        }
                    },
                ],
                as: "subCategory"
            }
        });
        let project = { _id: 1, sno: 1, name: 1, image: 1, status: 1, categoryId: 1, subCategoryId: 1, subCategory: 1, createdAt: 1 };
        aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "name") {
                sort = { "name": sortOrder };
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
            sort = { "name": 1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginate("product_types", aggPipe, limit, pageNo);
    }
}
exports.ProductTypeDao = ProductTypeDao;
exports.productTypeDao = new ProductTypeDao();
//# sourceMappingURL=productTypeDao.js.map