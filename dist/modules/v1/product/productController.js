"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productController = void 0;
const config = require("../../../config");
const productConstant = require("./productConstant");
const productDao_1 = require("./productDao");
const xlsx_1 = require("../../../lib/xlsx");
const json2csv_1 = require("../../../lib/json2csv");
const user_1 = require("../user");
/**
 * @function list
 * @description product Listing with pagination,
 * @author App Contrivance.
 */
const list = async function (params) {
    try {
        const step1 = await productDao_1.productDao.productList(params);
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
const productDetailAdmin = async function (params, tokenData) {
    try {
        const step1 = await productDao_1.productDao.productDetails(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function productEditAdmin
 * @description product Details,
 * @author App Contrivance.
 */
const productEditAdmin = async function (payload, tokenData) {
    try {
        const step1 = await productDao_1.productDao.productUpdate(payload);
        return productConstant.MESSAGES.SUCCESS.PRODUCT_UPDATED;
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
        const step1 = await productDao_1.productDao.productList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function products
 * @description Hawker Products
 */
const hawkerProducts = async (params) => {
    try {
        // let step1;
        // if (params.saleType === config.CONSTANT.RETAIL_SALE_TYPE.HAWKER) {
        // 	step1 = await storeCart.getAssignedHawkerVehicle(params);
        // } else {
        // 	step1 = await storeCart.getStoreProducts(params);
        // }
        // return config.MESSAGES.SUCCESS.DEFAULT(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function products
 * @description User Products
 */
const userProducts = async (params) => {
    try {
        const step1 = await productDao_1.productDao.userProducts(params);
        return config.MESSAGES.SUCCESS.DEFAULT({ "products": step1 });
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
        const step1 = await productDao_1.productDao.addProduct(params);
        return productConstant.MESSAGES.SUCCESS.PRODUCT_ADDED(step1);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function bulkUploadProduct
 */
const bulkUploadProduct = async function (file, tokenData) {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product !== 3) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        const productJson = await (0, xlsx_1.fileupload)(file);
        // console.log(productJson);
        productDao_1.productDao.bulkUploadProduct(productJson, tokenData.userId);
        return productConstant.MESSAGES.SUCCESS.BULK_PRODUCT_ADDED;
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
        let step1 = await productDao_1.productDao.productList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(step1);
        // }
    }
    catch (error) {
        return Promise.reject(error);
    }
};
/**
 * @function JmartProductlist
 * @description product Listing on Jmart,
 * @parameter latitude, longitude, pincode.
 */
const nearStoreProducts = async (params) => {
    try {
        // let result: any = {
        // 	fruit: [],
        // 	vegetable: [],
        // 	exoticFruit: [],
        // 	exoticVegetable: [],
        // 	cart: [],
        // 	cartChange: false,
        // 	storeId: ""
        // };
        // let cart: any = [];
        // const store = await storeDao.nearStore(params, [config.CONSTANT.STORE_TYPE.DELIVERY]);
        // const step1 = await storeProductDao.nearStoreProducts({ ...store[0], ...params });
        // if (step1.length > 0) {
        // 	result = step1[0];
        // 	result.storeId = store[0]._id;
        // }
        // if (params.userId && params.userId !== "") {
        // 	cart = await cartDao.userCartProducts(params) || [];
        // 	const cartTotal = cart.length;
        // 	for (let i = 0; i < cartTotal; i++) {
        // 		if (store.length > 0) {
        // 			// Check product availabe in store
        // 			const avail = await storeProductDao.getStoreProductById({ storeId: store[0]._id, productId: cart[i].productId });
        // 			let productQuantity = 0;
        // 			// Calculate product availability in store
        // 			if (cart[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_KG) {
        // 				productQuantity = (( cart[i].packetSize ) * (cart[i].packetNo) ) * 1000 ;
        // 			} else if ((cart[i].cartPriceType === config.CONSTANT.PRICE_TYPE.PER_GM)) {
        // 				productQuantity = (cart[i].packetSize  * cart[i].packetNo );
        // 			} else {
        // 				productQuantity = ( cart[i].packetSize ) * (cart[i].packetNo);
        // 			}
        // 			cart[i].storeAvailble = true;
        // 			result.cartChange = false;
        // 			cart[i].storeId = store[0]._id;
        // 			if (!avail || avail.quantity < productQuantity) {
        // 				cart[i].storeAvailble = false; // If store available is false means product is not available in store
        // 				result.cartChange = true; // If product is not available cart should be updated from frontend
        // 			}
        // 		} else {
        // 			cart[i].storeAvailble = false;
        // 			result.cartChange = true;
        // 		}
        // 	}
        // 	result.cart = cart;
        // } else {
        // 	result.cart = [];
        // }
        // console.log("*************Cart Product****************", result.cart);
        // return config.MESSAGES.SUCCESS.DEFAULT(result);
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
const productDetails = async (params) => {
    try {
        if (params.userId) {
            params.userDetails = await user_1.userDao.findUserById(params);
        }
        else {
            params.userDetails = { priceGroup: '' };
        }
        const details = await productDao_1.productDao.productDetail(params);
        return config.MESSAGES.SUCCESS.DEFAULT(details.data.length > 0 ? details.data[0] : {});
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const priceBulkUpload = async (tokenData) => {
    try {
        const productList = await productDao_1.productDao.productJsonToExcel();
        const fields = ["_id", "itemCode", "productName", "brand", "category", "mrp", "priceGroupA", "priceGroupB", "priceGroupC", "images", "stock", "discount", "packagingSize", "baseUm", "saleUm", "minimumOrderQuantity", "gst", "description", "instructions", "countryOfOrigin", "weight", "packedBy", "shelfLife", "expiryDate", "condition"];
        const excelResponse = await (0, json2csv_1.generateExcel)(productList, fields);
        (0, json2csv_1.removeExcelSheet)(excelResponse.path);
        return excelResponse.path;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const downloadSample = async (tokenData) => {
    try {
        // const productList = await productDao.productJsonToExcel();
        const fields = ["_id", "itemCode", "productName", "brand", "category", "mrp", "priceGroupA", "priceGroupB", "priceGroupC", "images", "stock", "discount", "packagingSize", "baseUm", "saleUm", "minimumOrderQuantity", "gst", "description", "instructions", "countryOfOrigin", "weight", "packedBy", "shelfLife", "expiryDate", "condition"];
        const excelResponse = await (0, json2csv_1.generateExcel)([], fields);
        (0, json2csv_1.removeExcelSheet)(excelResponse.path);
        return excelResponse.path;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const bulkUpdateProductPrice = async (file, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product !== 3) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        // const productJson: any = await fileupload(file);
        // console.log(".....", productJson);
        // productDao.bulkUpdateProductPrice(productJson);
        // return productConstant.MESSAGES.SUCCESS.BULK_PRODUCT_PRICE_ADDED;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const updateStoreStockup = async (payload, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product !== 3) {
        // // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // // }
        // payload.jMartId = tokenData.entityId;
        // await productDao.updateStoreStockup(payload);
        // return productConstant.MESSAGES.SUCCESS.STORE_PRODUCT_UPDATED;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const addWarehouseWasteJmart = async (payload, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product !== 3) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        // payload.jMartId = tokenData.entityId;
        // await warehouseWasteDao.warehouseWasteJmart(payload);
        // return productConstant.MESSAGES.SUCCESS.JMART_WASTE_ADDED;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const addWarehouseWasteStore = async (payload, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.STORE) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product === 1) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        // payload.storeId = tokenData.entityId;
        // await warehouseWasteDao.warehouseWasteStore(payload);
        // return productConstant.MESSAGES.SUCCESS.STORE_WASTE_ADDED;
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const warehouseWasteStoreList = async (payload, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.STORE) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product === 1) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        // payload.storeId = tokenData.entityId;
        // payload.type = config.CONSTANT.RETURN_PRODUCT_TYPE.STORE;
        // const result = await warehouseWasteDao.list(payload);
        // return config.MESSAGES.SUCCESS.DEFAULT(result);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const warehouseWasteJmartList = async (payload, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product === 1) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        payload.jMartId = tokenData.entityId;
        // payload.type = config.CONSTANT.RETURN_PRODUCT_TYPE.JMART;
        const result = {}; // await warehouseWasteDao.list(payload);
        return config.MESSAGES.SUCCESS.DEFAULT(result);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const warehouseWasteDetailJmart = async (params, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.J_MART) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product === 1) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        params.jMartId = tokenData.entityId;
        const result = {}; // await warehouseWasteDao.detail(params);
        return config.MESSAGES.SUCCESS.DEFAULT(result);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const productAction = async (params, tokenData) => {
    try {
        // if (tokenData.adminType !== config.CONSTANT.ADMIN_TYPE.STORE) {
        // 	return Promise.reject(config.MESSAGES.ERROR.UNAUTHORIZED_ACCESS);
        // }
        // if (tokenData.accountLevel === config.CONSTANT.ACCOUNT_LEVEL.SUB && tokenData.roles.product === 1) {
        // 	return Promise.reject(config.MESSAGES.ERROR.ACCESS_DENIED);
        // }
        let status = '';
        if (params.status == config.CONSTANT.STATUS.ACTIVE) {
            status = 'activated';
        }
        else if (params.status == config.CONSTANT.STATUS.DELETED) {
            status = 'deleted';
        }
        else if (params.status == config.CONSTANT.STATUS.INACTIVE) {
            status = 'in-activated';
        }
        const result = await productDao_1.productDao.updateProductStatus(params);
        return productConstant.MESSAGES.SUCCESS.PRODUCT_ACTION({ status });
    }
    catch (error) {
        return Promise.reject(error);
    }
};
const userProductList = async (params) => {
    try {
        if (params.userId) {
            params.userDetails = await user_1.userDao.findUserById(params);
        }
        else {
            params.userDetails = { priceGroup: '' };
        }
        const product = await productDao_1.productDao.userProductList(params);
        return config.MESSAGES.SUCCESS.DEFAULT(product);
    }
    catch (error) {
        return Promise.reject(error);
    }
};
exports.productController = {
    list,
    add,
    bulkUploadProduct,
    productlist,
    products,
    hawkerProducts,
    userProducts,
    nearStoreProducts,
    productDetails,
    productDetailAdmin,
    productEditAdmin,
    priceBulkUpload,
    bulkUpdateProductPrice,
    updateStoreStockup,
    addWarehouseWasteStore,
    addWarehouseWasteJmart,
    warehouseWasteStoreList,
    warehouseWasteJmartList,
    productAction,
    warehouseWasteDetailJmart,
    userProductList,
    downloadSample
};
//# sourceMappingURL=productController.js.map