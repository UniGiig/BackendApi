"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
const userValidator = require("./productValidator");
const productController_1 = require("./productController");
const uploadFIle_1 = require("../../../middleware/uploadFIle");
class ProductRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!ProductRoute.instance) {
            ProductRoute.instance = new ProductRoute();
        }
        return ProductRoute.instance.router;
    }
    init() {
        this.router.get("/list", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await productController_1.productController.list(Object.assign(Object.assign({}, req.body.adminData), req.query));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/add", userValidator.validateAddProduct, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await productController_1.productController.add(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/action/:Id", userValidator.validateAction, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productController_1.productController.productAction(Object.assign(Object.assign({}, req.body), req.params), req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/add/bulk-upload", 
        // userValidator.validateBulkUpload,
        uploadFIle_1.uploadFiles.file, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                console.log(req.file);
                //delete tokenData["status"];
                const result = await productController_1.productController.bulkUploadProduct(req.file, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/price/bulk-upload", userValidator.validateBulkUpload, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productController_1.productController.priceBulkUpload(req.body.adminData);
                res.setHeader("mode", "attachment");
                res.setHeader("type", "application/vnd.ms-excel");
                res.setHeader("ContentType", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                res.setHeader("filename", "productPrice.xlsx");
                res.setHeader("confine", false);
                return res.download(result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/download-sample", userValidator.validateBulkUpload, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productController_1.productController.downloadSample(req.body.adminData);
                res.setHeader("mode", "attachment");
                res.setHeader("type", "application/vnd.ms-excel");
                res.setHeader("ContentType", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                res.setHeader("filename", "productPrice.xlsx");
                res.setHeader("confine", false);
                return res.download(result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/price/bulk-upload", userValidator.validateBulkUpload, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productController_1.productController.bulkUpdateProductPrice(req.file.excelsheet, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/product/list", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                //delete tokenData["status"];
                const result = await productController_1.productController.productlist(req.query, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // used to get product details for user
        this.router.get("/user/detail/:Id", async (req, res) => {
            try {
                const result = await productController_1.productController.productDetails(Object.assign(Object.assign({}, req.query), req.params));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/detail/:Id", userValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const params = req.params;
                const tokenData = req.body.adminData;
                const result = await productController_1.productController.productDetailAdmin(params, tokenData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/edit", userValidator.validateEditProduct, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const payload = req.body;
                const tokenData = req.body.adminData;
                const result = await productController_1.productController.productEditAdmin(payload, tokenData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        // used to get product details for user
        this.router.get("/user/list", userValidator.validatelisting, async (req, res) => {
            try {
                const query = req.query;
                const result = await productController_1.productController.userProductList(query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.ProductRoute = ProductRoute;
ProductRoute.path = '/product';
//# sourceMappingURL=productRoute.js.map