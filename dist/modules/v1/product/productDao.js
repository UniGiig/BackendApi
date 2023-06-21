"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productDao = exports.ProductDao = void 0;
const BaseDao_1 = require("../base/BaseDao");
const config = require("../../../config");
const mongoose = require("mongoose");
const productConstant = require("./productConstant");
class ProductDao extends BaseDao_1.BaseDao {
    /**
     * @function Add Product
     */
    async addProduct(params) {
        try {
            const isExists = await this.findOne("products", { productNameLc: params.productName.toLowerCase(), category: params.category }, { _id: 1 }, {}, {});
            if (isExists) {
                return Promise.reject(productConstant.MESSAGES.ERROR.PRODUCT_ALREADY_EXIST);
            }
            // if (params.priceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
            // 	params.stock = params.stock * 1000;
            // 	params.threshold = params.threshold * 1000;
            // }
            params.productNameLc = params.productName;
            params.productName = params.productName.charAt(0).toUpperCase() + params.productName.slice(1);
            return await this.save("products", params);
        }
        catch (err) {
            return err;
        }
    }
    async updateProductStatus(params) {
        try {
            return await this.findOneAndUpdate("products", { _id: params.Id }, { status: params.status }, { new: true });
        }
        catch (err) {
            return err;
        }
    }
    /**
     * @function Bulk Upload Product
     */
    async bulkUploadProduct(products, userId) {
        try {
            for (let i of products) {
                if (i.priceType) {
                    i.priceType = i.priceType.trim();
                    i.priceType = i.priceType.charAt(0).toUpperCase() + i.priceType.slice(1);
                }
                let images = [];
                if (i.image) {
                    images = i.image.split(',');
                }
                let category = '';
                if (i.category) {
                    const categoryDetail = await this.findOne("categories", { name_lowercase: i.category.toLowerCase(), status: { $ne: config.CONSTANT.STATUS.DELETED } }, { _id: 1 }, {}, {});
                    category = categoryDetail ? categoryDetail._id : null;
                }
                const newproductObjectToSave = {
                    images,
                    packagingSize: i.packUm,
                    baseUm: i.baseUm,
                    saleUm: i.saleUm,
                    stock: i.stock,
                    priceType: i.priceType,
                    mrp: i.mrp,
                    userId,
                    description: i.description || "",
                    benefit: i.benefit || "",
                    howToUse: i.howToUse || "",
                    itemCode: i.itemCode,
                    productName: i.productName,
                    brand: i.brand,
                    category: i.category,
                    priceGroupA: i.priceGroupA,
                    priceGroupB: i.priceGroupB,
                    priceGroupC: i.priceGroupC,
                    discount: i.discount,
                    minimumOrderQuantity: i.minimumOrderQuantity,
                    gst: i.gst,
                    instructions: i.instructions || "",
                    countryOfOrigin: i.countryOfOrigin,
                    weight: i.weight,
                    packedBy: i.packedBy,
                    shelfLife: i.shelfLife,
                    expiryDate: i.expiryDate,
                    condition: i.condition
                };
                const query = {};
                query["productName"] = i.productName;
                query["brand"] = i.brand;
                const isExists = await this.findOne("products", query, {}, {}, {});
                if (isExists) {
                    const productObjectToSave = newproductObjectToSave;
                    productObjectToSave["userId"] = userId;
                    if (images.length > 0) {
                        images = [...images, ...isExists.images];
                        productObjectToSave["images"] = images;
                    }
                    await this.updateOne("products", query, productObjectToSave, {});
                }
                else {
                    await this.save("products", Object.assign(Object.assign({}, query), newproductObjectToSave));
                }
            }
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function productJsonToExcel
    */
    async productJsonToExcel() {
        try {
            const aggPipe = [];
            aggPipe.push({
                $match: {
                    status: config.CONSTANT.STATUS.ACTIVE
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
                    category: { $ifNull: ['$category.name', ''] }
                }
            });
            const productList = await this.aggregate("products", aggPipe, {});
            return productList;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async getProductDetails(params) {
        try {
            const aggPipe = [];
            const match = {
                status: config.CONSTANT.STATUS.ACTIVE
            };
            match._id = new mongoose.Types.ObjectId(params._id);
            aggPipe.push({
                $match: match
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
                    category: { $ifNull: ['$category.name', ''] }
                }
            });
            const productList = await this.aggregate("products", aggPipe, {});
            return productList;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function bulkUpdateProductPrice
    */
    async bulkUpdateProductPrice(productList) {
        try {
            for (let i of productList) {
                const update = { "$set": { price: i.price, priceType: i.priceType } };
                const updateStore = { "$set": { price: i.price, priceType: i.priceType, offerPrice: i.price, offerDiscount: 0 } };
                await this.updateOne("products", { _id: new mongoose.Types.ObjectId(i._id) }, update, {});
                // this.updateMany("storeproducts", { productId: new mongoose.Types.ObjectId(i._id) }, updateStore, {});
            }
            const couponQuery = {};
            couponQuery["discountType"] = config.CONSTANT.DISCOUNT_TYPE.PRODUCT;
            const updateCoupon = {};
            updateCoupon["$set"] = { status: config.CONSTANT.STATUS.INACTIVE };
            this.updateMany("offers", couponQuery, updateCoupon, {});
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function product details
     */
    async productDetails(params) {
        const query = {};
        query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        return await this.findOne("products", query, {}, {}, {});
    }
    /**
     * @function product details
     */
    async productUpdate(params) {
        const query = {};
        query["_id"] = { "$eq": new mongoose.Types.ObjectId(params.Id) };
        const productDetail = await this.findOne("products", query, { price: 1 }, {}, {});
        // if (params.priceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
        // 	params.stock = params.stock * 1000;
        // 	params.threshold = params.threshold * 1000;
        // }
        params.productNameLc = params.productName;
        params.productName = params.productName.charAt(0).toUpperCase() + params.productName.slice(1);
        const update = {};
        update["$set"] = params;
        const unset = {};
        if (!params.subCategory) {
            unset.subCategory = 1;
        }
        if (!params.productType) {
            unset.productType = 1;
        }
        if (!params.subCategory || !params.productType) {
            update["$unset"] = unset;
        }
        // let isUpdated = false;
        // if (productDetail.price.toFixed(2) !== params.price.toFixed(2)) {
        // 	isUpdated = true;
        // }
        await this.updateOne("products", query, update, {});
        //console.log("||||**************||||", isUpdated, productDetail.price.toFixed(2), params.price.toFixed(2));
        // if (isUpdated) {
        // 	// this.updateMany("storeproducts",
        // 	// {productId: new mongoose.Types.ObjectId(params.Id)},
        // 	// {"$set": {price: params.price, offerPrice: params.price, offerDiscount: 0 }}, {});
        // 	const couponQuery = {};
        // 	couponQuery["discountType"] = config.CONSTANT.DISCOUNT_TYPE.PRODUCT;
        // 	couponQuery["productIds"] = {"$eq":  new mongoose.Types.ObjectId(params.Id) };
        // 	const updateCoupon = {};
        // 	updateCoupon["$set"] = { status: config.CONSTANT.STATUS.INACTIVE };
        // 	this.updateMany("coupon", couponQuery, updateCoupon, {});
        // 	return;
        // }
    }
    async productList(params) {
        if (params.all) {
            return await this.find("products", {}, {}, {}, { "productName": 1 }, {}, {});
        }
        let { pageNo, limit, searchKey, sortBy, isAuction, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        if (status) {
            match["status"] = { "$eq": status };
        }
        else {
            match["status"] = { "$ne": config.CONSTANT.STATUS.DELETED };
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
        aggPipe.push({
            $addFields: {
                category: { $ifNull: ['$subCategory', '$productType', '$category'] }
            }
        });
        aggPipe.push({
            $lookup: {
                from: "product_types",
                localField: "category",
                foreignField: "_id",
                as: "product_types"
            }
        });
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
        return await this.paginate("products", aggPipe, limit, pageNo);
    }
    async getAllJmartProductList(params) {
        try {
            let aggPipe = [];
            let match = {};
            match["_id"] = params.entityId;
            aggPipe.push({ $match: match });
            aggPipe.push({ $project: { products: "$products" } });
            let lookup = {
                from: "products",
                localField: "products",
                foreignField: "_id",
                as: "productList"
            };
            aggPipe.push({ $lookup: lookup });
            aggPipe.push({ $unwind: "$productList" });
            let project = {
                _id: 1, "productList.sno": "$productList.productId", "productList.productId": 1, "productList.productName": 1, "productList.productType": 1, "productList.price": 1, "productList.priceType": 1, "productList.status": 1,
                "productList.packagingSize": 1, "productList.createdAt": 1, "productList._id": 1, "productList.threshold": 1, "productList.stock": 1, "productList.images": 1
            };
            aggPipe.push({ "$project": project });
            aggPipe.push({ "$sort": { "productList.productName": 1 } });
            // return await this.getAllDoc("j_marts", aggPipe);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async jmartProductList(params) {
        let { pageNo, limit, userId, searchKey, sortBy, sortOrder, status, fromDate, toDate } = params;
        let aggPipe = [];
        let match = {};
        match["_id"] = params.entityId;
        aggPipe.push({ $match: match });
        aggPipe.push({ $project: { products: "$products" } });
        let lookup = {
            from: "products",
            localField: "products",
            foreignField: "_id",
            as: "productList"
        };
        aggPipe.push({ $lookup: lookup });
        aggPipe.push({ $unwind: "$productList" });
        let project = {
            _id: 1, "productList.sno": "$productList.productId", "productList.productId": 1, "productList.productName": 1, "productList.productType": 1, "productList.price": 1, "productList.priceType": 1, "productList.status": 1,
            "productList.packagingSize": 1, "productList.createdAt": 1, "productList._id": 1, "productList.threshold": 1, "productList.stock": 1, "productList.images": 1
        };
        aggPipe.push({ "$project": project });
        let match1 = {};
        if (status) {
            match1["status"] = { $eq: status };
        }
        if (searchKey) {
            match1["$or"] = [
                { "productList.productName": { "$regex": searchKey, "$options": "-i" } },
                { "productList.productId": { "$regex": searchKey, "$options": "-i" } }
            ];
        }
        if (fromDate && !toDate) {
            match1["productList.createdAt"] = { "$gte": new Date(fromDate) };
        }
        else if (!fromDate && toDate) {
            match1["productList.createdAt"] = { "$lte": new Date(toDate) };
        }
        else if (fromDate && toDate) {
            match1["productList.createdAt"] = { "$gte": new Date(fromDate), "$lte": new Date(toDate) };
        }
        aggPipe.push({ $match: match1 });
        let sort = {};
        if (sortBy && sortOrder) {
            if (sortBy === "productName") {
                sort = { "productList.productName": sortOrder };
            }
            else if (sortBy === "ProductType") {
                sort = { "productList.productType": sortOrder };
            }
            else {
                sort = { "productList.price": sortOrder };
            }
        }
        else {
            sort = { "productList.productName": 1 };
        }
        aggPipe.push({ "$sort": sort });
        //return await this.paginateWithNextHit("j_marts", aggPipe, limit, pageNo);
    }
    async userProducts(params) {
        let paginate = {};
        paginate.limit = 15;
        paginate.skip = 0;
        return await this.find("products", {}, {}, {}, {}, paginate, {});
    }
    /**
     * @function getAllProductList
     * @description this function is used to get all product list and map with storeProduct to get the
     * intital quantity for every product that are saved in store
     */
    async getAllProductList(params) {
        try {
            const storeId = new mongoose.Types.ObjectId(params.storeId);
            const aggregation = [];
            if (params.type) {
                aggregation.push({ "$match": { productType: { "$eq": params.type } } });
            }
            const lookup = {
                from: "storeproducts",
                let: { productId: "$_id" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$productId", "$$productId"] },
                                    { "$eq": ["$storeId", storeId] }
                                ]
                            }
                        }
                    },
                    { "$project": { productId: 1, storeId: 1, jMartId: 1, quantity: 1, price: 1 } }
                ],
                as: "storeProduct"
            };
            aggregation.push({ "$lookup": lookup });
            const addFields = {
                storeProductDetail: {
                    "$cond": {
                        "if": { $gt: [{ "$size": "$storeProduct" }, 0] },
                        "then": { $arrayElemAt: ["$storeProduct", 0] },
                        "else": { "quantity": 0, price: 0 }
                    }
                }
            };
            aggregation.push({ "$addFields": addFields });
            aggregation.push({
                "$project": {
                    price: { "$cond": { if: { "$gt": ["$storeProductDetail.price", 0] }, then: "$storeProductDetail.price", else: "$price" } },
                    images: 1, productName: 1, productType: 1, priceType: 1, createdAt: 1, updatedAt: 1, sno: 1, productId: 1, storeProductDetail: 1
                }
            });
            aggregation.push({ "$sort": { productName: 1 } });
            return this.getAllDoc("products", aggregation);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    /**
     * @function updateStoreStock
     * @description Increase the store products and decrease the egreen inventory
    */
    async updateStoreStock(payload) {
        try {
            const product = payload.product;
            await this.validateProductStock(product);
            for (let i of product) {
                let quantity = i.quantity;
                if (i.quantityType === config.CONSTANT.PRICE_TYPE.PER_KG) {
                    quantity = quantity * 1000;
                }
                this.updateOne("products", { _id: new mongoose.Types.ObjectId(i.productId) }, { "$inc": { quantity: -quantity } }, {});
            }
            return;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async validateProductStock(product) {
        try {
            for (let i of product) {
                let quantity = i.quantity;
                if (i.quantityType === config.CONSTANT.PRICE_TYPE.PER_KG) {
                    quantity = quantity * 1000;
                }
                const productQuantity = await this.findOne("products", { _id: new mongoose.Types.ObjectId(i.productId) }, { quantity: 1 }, {}, {});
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
    async userProductList(params) {
        let { pageNo, limit, Id, isTopSelling, searchKey, userDetails, sortBy, sortOrder, userId, isAuction, isDealOfTheDay, productType, category, subCategory, fromDate, toDate } = params;
        let aggPipe = [];
        let match = { status: { "$eq": config.CONSTANT.STATUS.ACTIVE } };
        // if (Id) {
        // 	match["_id"] = { $eq: new mongoose.Types.ObjectId(Id) };
        // }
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
                categoryName: { $ifNull: ['$category.name', ''] }
            }
        });
        if (productType) {
            match.productType = { "$eq": productType };
        }
        if (subCategory) {
            // subCategory.forEach((category, index) => {
            // 	subCategory[index] = new mongoose.Types.ObjectId(category);
            // });
            match.categories = { "$in": [new mongoose.Types.ObjectId(subCategory)] };
        }
        if (category && !subCategory) {
            match.categories = { "$in": [new mongoose.Types.ObjectId(category)] };
        }
        if (isAuction == true) {
            match["isAuction"] = { "$eq": isAuction };
        }
        else {
            match["isAuction"] = { "$eq": false };
        }
        if (isTopSelling == true) {
            match["isTopSelling"] = { "$eq": isTopSelling };
        }
        else {
            match["isTopSelling"] = { "$eq": false };
        }
        if (isDealOfTheDay == true) {
            match["isDealOfTheDay"] = { "$eq": isDealOfTheDay };
        }
        else {
            match["isDealOfTheDay"] = { "$eq": false };
        }
        if (searchKey) {
            searchKey = searchKey;
            match["$or"] = [
                { "productName": { "$regex": searchKey, "$options": "i" } },
                { "categoryName": { "$regex": searchKey, "$options": "i" } },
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
        if (userId) {
            aggPipe.push({
                "$lookup": {
                    from: "carts",
                    let: { productId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$productId", "$$productId"] },
                                        { "$eq": ["$userId", new mongoose.Types.ObjectId(userId)] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "carts"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$carts",
                    preserveNullAndEmptyArrays: true
                }
            });
        }
        aggPipe.push({
            $addFields: {
                addedCartQuantity: { $ifNull: ["$carts.quantity", 0] }
            }
        });
        if (isAuction) {
            aggPipe.push({
                "$lookup": {
                    from: "bids",
                    let: { productId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$productId", "$$productId"] }
                                    ]
                                }
                            }
                        },
                        {
                            "$lookup": {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "users"
                            }
                        },
                        {
                            $unwind: {
                                path: "$users",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: {
                                name: "$users.name",
                                email: "$users.email",
                                mobileNo: "$users.mobileNo"
                            }
                        },
                        {
                            "$project": {
                                users: 0,
                            }
                        }
                    ],
                    as: "bids"
                }
            });
        }
        // let project = { _id: 1, sno: 1, productId: 1, productName: 1, productType: 1, price: 1, priceType: 1, images: 1, threshold: 1, stock: 1, packagingSize: 1,
        // 	status: 1, createdAt: 1, quantity: 1 };
        // aggPipe.push({ "$project": project });
        aggPipe.push({
            $addFields: {
                distributerPrice: {
                    $switch: {
                        branches: [
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.A] },
                                then: "$priceGroupA"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.B] },
                                then: "$priceGroupB"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.C] },
                                then: "$priceGroupC"
                            }
                        ],
                        default: "$mrp"
                    }
                },
                productName: {
                    $concat: [
                        { $toUpper: { $substr: ["$productName", 0, 1] } },
                        { $substr: ["$productName", 1, { $strLenCP: "$productName" }] }
                    ]
                }
            }
        });
        let sort = {};
        if (sortBy && sortOrder) {
            sort = { [sortBy]: sortOrder };
        }
        else {
            sort = { "productName": 1 };
        }
        aggPipe.push({ "$sort": sort });
        return await this.paginate("products", aggPipe, limit, pageNo);
    }
    async productDetail(params) {
        let { pageNo, limit, Id, userDetails, searchKey, sortBy, sortOrder, userId, isAuction, isDealOfTheDay, productType, category, subCategory, fromDate, toDate } = params;
        let aggPipe = [];
        let match = { status: { "$eq": config.CONSTANT.STATUS.ACTIVE } };
        if (Id) {
            match["_id"] = { $eq: new mongoose.Types.ObjectId(Id) };
        }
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
                categoryName: { $ifNull: ['$category.name', ''] }
            }
        });
        aggPipe.push({ "$match": match });
        if (userId) {
            aggPipe.push({
                "$lookup": {
                    from: "carts",
                    let: { productId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$productId", "$$productId"] },
                                        { "$eq": ["$userId", new mongoose.Types.ObjectId(userId)] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "carts"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$carts",
                    preserveNullAndEmptyArrays: true
                }
            });
        }
        aggPipe.push({
            $addFields: {
                addedCartQuantity: { $ifNull: ["$carts.quantity", 0] }
            }
        });
        aggPipe.push({
            "$lookup": {
                from: "bids",
                let: { productId: "$_id" },
                pipeline: [
                    {
                        "$match": {
                            "$expr": {
                                "$and": [
                                    { "$eq": ["$productId", "$$productId"] }
                                ]
                            }
                        }
                    },
                    {
                        "$lookup": {
                            from: "users",
                            let: { userId: "$userId" },
                            pipeline: [
                                {
                                    "$match": {
                                        "$expr": {
                                            "$and": [
                                                { "$eq": ["$_id", "$$userId"] }
                                            ]
                                        }
                                    }
                                }
                            ],
                            as: "users"
                        }
                    },
                    {
                        $unwind: {
                            path: "$users",
                            preserveNullAndEmptyArrays: true
                        }
                    },
                    {
                        $addFields: {
                            name: "$users.name",
                            email: "$users.email",
                            mobileNo: "$users.mobileNo"
                        }
                    },
                    {
                        "$project": {
                            users: 0,
                        }
                    }
                ],
                as: "bids"
            }
        });
        aggPipe.push({
            $addFields: {
                distributerPrice: {
                    $switch: {
                        branches: [
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.A] },
                                then: "$priceGroupA"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.B] },
                                then: "$priceGroupB"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.C] },
                                then: "$priceGroupC"
                            }
                        ],
                        default: "$mrp"
                    }
                },
                productName: {
                    $concat: [
                        { $toUpper: { $substr: ["$productName", 0, 1] } },
                        { $substr: ["$productName", 1, { $strLenCP: "$productName" }] }
                    ]
                }
            }
        });
        return await this.paginate("products", aggPipe, limit, pageNo);
    }
    async bestSellerProducts(params) {
        let { pageNo, limit, Id, userDetails, searchKey, sortBy, sortOrder, userId, isAuction, isDealOfTheDay, productType, category, subCategory, fromDate, toDate } = params;
        let aggPipe = [];
        let match = { status: { "$eq": config.CONSTANT.STATUS.ACTIVE } };
        match["isTopSelling"] = { $eq: true };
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
                categoryName: { $ifNull: ['$category.name', ''] }
            }
        });
        if (productType) {
            match.productType = { "$eq": productType };
        }
        if (subCategory) {
            // subCategory.forEach((category, index) => {
            // 	subCategory[index] = new mongoose.Types.ObjectId(category);
            // });
            match.categories = { "$in": [new mongoose.Types.ObjectId(subCategory)] };
        }
        if (category) {
            match.categoryName = { "$eq": category };
        }
        if (isAuction == true) {
            match["isAuction"] = { "$eq": isAuction };
        }
        else {
            match["isAuction"] = { "$eq": false };
        }
        if (isDealOfTheDay == true) {
            match["isDealOfTheDay"] = { "$eq": isDealOfTheDay };
        }
        else {
            match["isDealOfTheDay"] = { "$eq": false };
        }
        if (searchKey) {
            searchKey = searchKey;
            match["$or"] = [
                { "productName": { "$regex": searchKey, "$options": "i" } },
                { "categoryName": { "$regex": searchKey, "$options": "i" } },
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
        if (userId) {
            aggPipe.push({
                "$lookup": {
                    from: "carts",
                    let: { productId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$productId", "$$productId"] },
                                        { "$eq": ["$userId", new mongoose.Types.ObjectId(userId)] },
                                    ]
                                }
                            }
                        }
                    ],
                    as: "carts"
                }
            });
            aggPipe.push({
                $unwind: {
                    path: "$carts",
                    preserveNullAndEmptyArrays: true
                }
            });
        }
        aggPipe.push({
            $addFields: {
                addedCartQuantity: { $ifNull: ["$carts.quantity", 0] }
            }
        });
        if (isAuction) {
            aggPipe.push({
                "$lookup": {
                    from: "bids",
                    let: { productId: "$_id" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$productId", "$$productId"] }
                                    ]
                                }
                            }
                        },
                        {
                            "$lookup": {
                                from: "users",
                                let: { userId: "$userId" },
                                pipeline: [
                                    {
                                        "$match": {
                                            "$expr": {
                                                "$and": [
                                                    { "$eq": ["$_id", "$$userId"] }
                                                ]
                                            }
                                        }
                                    }
                                ],
                                as: "users"
                            }
                        },
                        {
                            $unwind: {
                                path: "$users",
                                preserveNullAndEmptyArrays: true
                            }
                        },
                        {
                            $addFields: {
                                name: "$users.name",
                                email: "$users.email",
                                mobileNo: "$users.mobileNo"
                            }
                        },
                        {
                            "$project": {
                                users: 0,
                            }
                        },
                        {
                            $sort: {
                                bidAmount: -1
                            }
                        }
                    ],
                    as: "bids"
                }
            });
        }
        // let project = { _id: 1, sno: 1, productId: 1, productName: 1, productType: 1, price: 1, priceType: 1, images: 1, threshold: 1, stock: 1, packagingSize: 1,
        // 	status: 1, createdAt: 1, quantity: 1 };
        // aggPipe.push({ "$project": project });
        let sort = {};
        if (sortBy && sortOrder) {
            sort = { [sortBy]: sortOrder };
        }
        else {
            sort = { "productName": 1 };
        }
        aggPipe.push({ "$sort": sort });
        aggPipe.push({ $limit: 4 });
        aggPipe.push({
            $addFields: {
                distributerPrice: {
                    $switch: {
                        branches: [
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.A] },
                                then: "$priceGroupA"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.B] },
                                then: "$priceGroupB"
                            },
                            {
                                case: { $eq: [userDetails.priceGroup, config.CONSTANT.PRICE_GROUP.C] },
                                then: "$priceGroupC"
                            }
                        ],
                        default: "$mrp"
                    }
                },
                productName: {
                    $concat: [
                        { $toUpper: { $substr: ["$productName", 0, 1] } },
                        { $substr: ["$productName", 1, { $strLenCP: "$productName" }] }
                    ]
                }
            }
        });
        return await this.aggregate("products", aggPipe, {});
    }
}
exports.ProductDao = ProductDao;
exports.productDao = new ProductDao();
//# sourceMappingURL=productDao.js.map