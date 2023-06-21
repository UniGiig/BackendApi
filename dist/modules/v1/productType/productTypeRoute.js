"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductTypeRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
const productTypeValidator = require("./productTypeValidator");
const productTypeController_1 = require("./productTypeController");
class ProductTypeRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!ProductTypeRoute.instance) {
            ProductTypeRoute.instance = new ProductTypeRoute();
        }
        return ProductTypeRoute.instance.router;
    }
    init() {
        this.router.get("/list", productTypeValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                console.log("Test");
                // delete tokenData["status"];
                const result = await productTypeController_1.productTypeController.list(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                console.log("Err", err);
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/add", productTypeValidator.validateAddProductType, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await productTypeController_1.productTypeController.add(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/edit", productTypeValidator.validateEditProductType, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productTypeController_1.productTypeController.edit(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/detail/:Id", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await productTypeController_1.productTypeController.detail(req.params, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        ///////////////// User API ///////////////
        this.router.get("/user/list", async (req, res) => {
            try {
                const result = await productTypeController_1.productTypeController.userTypesList(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                console.log("Err", err);
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.ProductTypeRoute = ProductTypeRoute;
ProductTypeRoute.path = '/product-type';
//# sourceMappingURL=productTypeRoute.js.map