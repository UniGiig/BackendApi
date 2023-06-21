"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRoute = void 0;
const routes_1 = require("../../../routes/routes");
const response_1 = require("../../../utils/response");
const AuthToken_1 = require("../../../middleware/AuthToken");
const categoryValidator = require("./categoryValidator");
const categoryController_1 = require("./categoryController");
class CategoryRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!CategoryRoute.instance) {
            CategoryRoute.instance = new CategoryRoute();
        }
        return CategoryRoute.instance.router;
    }
    init() {
        this.router.get("/list", categoryValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await categoryController_1.categoryController.list(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                console.log("Err", err);
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/sub-category/list", categoryValidator.validatelisting, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await categoryController_1.categoryController.subCategorylist(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                console.log("Err", err);
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/add", categoryValidator.validateAddCategory, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await categoryController_1.categoryController.add(req.body, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/edit", categoryValidator.validateEditCategory, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                // delete tokenData["status"];
                const result = await categoryController_1.categoryController.edit(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/detail/:Id", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await categoryController_1.categoryController.detail(req.params, req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/action/:Id", categoryValidator.validateAction, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                const result = await categoryController_1.categoryController.deleteCategory(Object.assign(Object.assign({}, req.params), req.body), req.body.adminData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        ///////////////// User API ///////////////
        this.router.get("/user/list", categoryValidator.validatelisting, async (req, res) => {
            try {
                const result = await categoryController_1.categoryController.userCategoryList(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                console.log("Err", err);
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.CategoryRoute = CategoryRoute;
CategoryRoute.path = '/category';
//# sourceMappingURL=categoryRoute.js.map