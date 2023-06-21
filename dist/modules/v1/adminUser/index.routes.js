"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminUserRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./adminUserValidator");
const response_1 = require("../../../utils/response");
const adminUserController_1 = require("./adminUserController");
const AuthToken_1 = require("../../../middleware/AuthToken");
const tokenManager = require("../../../utils/tokenManager");
class AdminUserRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!AdminUserRoute.instance) {
            AdminUserRoute.instance = new AdminUserRoute();
        }
        return AdminUserRoute.instance.router;
    }
    init() {
        this.router.post("/login", userValidator.login, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.login(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/profile", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.profile(req.body);
                console.log(result);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/forgot-password", userValidator.forgotPassword, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.forgotPassword(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/change-password", userValidator.changePassword, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.changePassword(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/verify-token", userValidator.verifyToken, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.verifyToken(Object.assign(Object.assign({}, req.body), req.query));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/change-forgot-password", userValidator.changeForgotPassword, async (req, res) => {
            try {
                let tokenData = await tokenManager.verifyToken(Object.assign(Object.assign({}, req.query), req.body), "common");
                let result = await adminUserController_1.adminUserController.changeForgotPassword(Object.assign(Object.assign(Object.assign({}, req.body), req.query), { userData: { userId: tokenData.userId } }));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/user-list", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.userList(Object.assign(Object.assign({}, req.query), req.body));
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/logout", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await adminUserController_1.adminUserController.logout(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.AdminUserRoute = AdminUserRoute;
AdminUserRoute.path = '/admin';
//# sourceMappingURL=index.routes.js.map