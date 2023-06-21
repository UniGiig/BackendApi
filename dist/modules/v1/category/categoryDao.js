"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryDao = exports.CategoryDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
const productTypeConstant = require("./categoryConstant");
class CategoryDao extends BaseDao_1.BaseDao {
    /**
     * @function Add Product
     */
    async addCategory(params) {
        try {
            const isExists = await this.findOne("categories", { name_lowercase: params.name.toLowerCase(), status: { $ne: config.CONSTANT.STATUS.DELETED } }, { _id: 1 }, {}, {});
            if (isExists) {
                return Promise.reject(productTypeConstant.MESSAGES.ERROR.CATEGORY_ALREADY_EXIST);
            }
            params.name_lowercase = params.name.toLowerCase();
            return await this.save("categories", params);
        }
        catch (err) {
            return Promise.reject(err);
        }
    }
    async categoryList(params) {
        if (params.all) {
            return await this.find("categories", {}, {}, {}, { "name": 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, brand, categoryId, skipCategory, categoryType, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (categoryType == "category") {
            match["categoryId"] = { $exists: false };
        }
        if (categoryId) {
            match["categoryId"] = { "$eq": new mongoose.Types.ObjectId(categoryId) };
        }
        if (skipCategory) {
            match["_id"] = { "$ne": new mongoose.Types.ObjectId(skipCategory) };
        }
        if (status) {
            match["status"] = { "$eq": status };
        }
        else {
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (brand) {
            match["brand"] = { "$eq": brand };
        }
        if (searchKey) {
            searchKey = searchKey.replace(/[-[\]{}()*+?.,\\/^$|#\s]/g, "\\$&");
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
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
        let project = { _id: 1, sno: 1, name: 1, image: 1, brand: 1, categoryId: 1, status: 1, createdAt: 1 };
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
        aggPipe.push({
            "$lookup": {
                from: "categories",
                let: { catId: "$categoryId" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$_id", "$$catId"] }
                                ]
                            }
                        }
                    }
                ],
                as: "categoryDetail"
            }
        });
        aggPipe.push({
            "$unwind": {
                path: "$categoryDetail",
                preserveNullAndEmptyArrays: true
            }
        });
        let matchCondition = [];
        matchCondition.push({ "$eq": ["$categoryId", "$$catId"] });
        if (skipCategory) {
            matchCondition.push({ "$ne": ["$_id", new mongoose.Types.ObjectId(skipCategory)] });
        }
        aggPipe.push({
            "$lookup": {
                from: "categories",
                let: { catId: "$_id" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": matchCondition
                            }
                        }
                    },
                    {
                        "$lookup": {
                            from: "categories",
                            let: { catId: "$_id" },
                            pipeline: [
                                {
                                    "$match": {
                                        "$expr": {
                                            "$and": matchCondition
                                        }
                                    }
                                },
                            ],
                            as: "category"
                        }
                    }
                ],
                as: "category"
            }
        });
        return await this.paginate("categories", aggPipe, limit, pageNo);
    }
    async subCategoryList(params) {
        if (params.all) {
            return await this.find("product_types", {}, {}, {}, { "name": 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, categoryId, subCategoryId, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (status) {
            match["status"] = { "$eq": status };
        }
        else {
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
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
                { "name": { "$regex": searchKey, "$options": "-i" } },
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
        if (categoryId || subCategoryId) {
            aggPipe.push({
                "$lookup": {
                    from: "product_types",
                    let: { categoryId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$subCategoryId", "$$categoryId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "category"
                }
            });
        }
        if (categoryId) {
            aggPipe.push({
                "$lookup": {
                    from: "categories",
                    let: { categoryId: "$categoryId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$categoryId"] }
                                    ]
                                }
                            }
                        }
                    ],
                    as: "category"
                }
            });
            aggPipe.push({
                "$unwind": {
                    path: "$category",
                    preserveNullAndEmptyArrays: true
                }
            });
        }
        if (subCategoryId) {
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
                        }
                    ],
                    as: "category"
                }
            });
            aggPipe.push({
                "$unwind": {
                    path: "$category",
                    preserveNullAndEmptyArrays: true
                }
            });
        }
        return await this.paginate("product_types", aggPipe, limit, pageNo);
    }
    async updateCategory(params) {
        const query = {};
        query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        const isExists = await this.findOne("categories", { _id: { "$ne": new mongoose.Types.ObjectId(params.Id) }, name_lowercase: params.name.toLowerCase(), status: { $ne: config.CONSTANT.STATUS.DELETED } }, {}, {}, {});
        if (isExists) {
            return Promise.reject(productTypeConstant.MESSAGES.ERROR.CATEGORY_ALREADY_EXIST);
        }
        const update = {};
        params.name_lowercase = params.name.toLowerCase();
        update["$set"] = params;
        await this.updateOne("categories", query, update, {});
    }
    async listForUser(params) {
        if (params.all) {
            return await this.find("categories", {}, {}, {}, { name: 1, status: 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, categoryType, categoryId, skipCategory, brand, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (categoryType == "category") {
            match["categoryId"] = { $exists: false };
        }
        if (categoryId) {
            match["categoryId"] = { "$eq": new mongoose.Types.ObjectId(categoryId) };
        }
        if (skipCategory) {
            match["_id"] = { "$eq": new mongoose.Types.ObjectId(skipCategory) };
        }
        if (status) {
            match["status"] = { "$eq": status };
        }
        else {
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (brand) {
            match["brand"] = { "$eq": brand };
        }
        if (status) {
            match["status"] = { "$eq": status };
        }
        if (searchKey) {
            searchKey = searchKey.replace(/[-[\]{}()*+?.,\\/^$|#\s]/g, "\\$&");
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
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
                from: "categories",
                let: { catId: "$_id" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$categoryId", "$$catId"] }
                                ]
                            }
                        }
                    },
                    {
                        "$lookup": {
                            from: "categories",
                            let: { catId: "$_id" },
                            pipeline: [
                                {
                                    "$match": {
                                        "$expr": {
                                            "$and": [
                                                { "$eq": ["$categoryId", "$$catId"] }
                                            ]
                                        }
                                    }
                                },
                            ],
                            as: "category"
                        }
                    }
                ],
                as: "category"
            }
        });
        // let project = { _id: 1, sno: 1, name: 1, image: 1, status: 1, categoryId: 1, subCategoryId: 1 , category: 1, createdAt: 1};
        // aggPipe.push({ "$project": project });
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
        return await this.paginate("categories", aggPipe, limit, pageNo);
    }
    async getCategoryDetail(params) {
        return this.findOneLean("categories", { _id: params.Id }, {}, {});
    }
    async deleteCategory(params) {
        const query = {};
        if (params.status == config.CONSTANT.STATUS.DELETED) {
            query["$or"] = [{ _id: { "$eq": new mongoose.Types.ObjectId(params.Id) } }, { categoryId: { "$eq": new mongoose.Types.ObjectId(params.Id) } }];
        }
        else {
            query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        }
        const update = {};
        update["$set"] = { status: params.status };
        await this.updateOne("categories", query, update, {});
    }
    async categories(params) {
        let { pageNo, limit, searchKey, categoryType, categoryId, skipCategory, brand, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (categoryType == "category") {
            match["categoryId"] = { $exists: false };
        }
        if (categoryId) {
            match["categoryId"] = { "$eq": new mongoose.Types.ObjectId(categoryId) };
        }
        if (skipCategory) {
            match["_id"] = { "$eq": new mongoose.Types.ObjectId(skipCategory) };
        }
        if (status) {
            match["status"] = { "$eq": status };
        }
        else {
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
        }
        if (brand) {
            match["brand"] = { "$eq": brand };
        }
        if (status) {
            match["status"] = { "$eq": status };
        }
        if (searchKey) {
            searchKey = searchKey.replace(/[-[\]{}()*+?.,\\/^$|#\s]/g, "\\$&");
            match["$or"] = [
                { "name": { "$regex": searchKey, "$options": "-i" } },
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
                from: "categories",
                let: { catId: "$_id" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$categoryId", "$$catId"] }
                                ]
                            }
                        }
                    },
                    {
                        "$lookup": {
                            from: "categories",
                            let: { catId: "$_id" },
                            pipeline: [
                                {
                                    "$match": {
                                        "$expr": {
                                            "$and": [
                                                { "$eq": ["$categoryId", "$$catId"] }
                                            ]
                                        }
                                    }
                                },
                            ],
                            as: "category"
                        }
                    }
                ],
                as: "category"
            }
        });
        // let project = { _id: 1, sno: 1, name: 1, image: 1, status: 1, categoryId: 1, subCategoryId: 1 , category: 1, createdAt: 1};
        // aggPipe.push({ "$project": project });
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
        return await this.aggregate("categories", aggPipe, {});
    }
}
exports.CategoryDao = CategoryDao;
exports.categoryDao = new CategoryDao();
//# sourceMappingURL=categoryDao.js.map