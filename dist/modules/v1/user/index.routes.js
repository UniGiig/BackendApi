"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./userValidator");
const response_1 = require("../../../utils/response");
const userController_1 = require("./userController");
const AuthToken_1 = require("../../../middleware/AuthToken");
class UserRoute extends routes_1.BaseRoute {
    constructor() {
        super();
        this.init();
    }
    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!UserRoute.instance) {
            UserRoute.instance = new UserRoute();
        }
        return UserRoute.instance.router;
    }
    init() {
        this.router.post("/signup", userValidator.validateSignup, async (req, res) => {
            try {
                let result = await userController_1.userController.signup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/login", userValidator.validateLogin, async (req, res) => {
            try {
                let result = await userController_1.userController.login(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        /**
         *@URL login/otp - Login With OTP
         *@Description : This api is to login with otp to verify the otp and will return the access toekn
         */
        this.router.post("/login/otp", userValidator.validateLoginWithOtp, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.loginWithOtp(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/profile", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.profile(req.body.userData);
                console.log(result);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/forgot-password", userValidator.forgotPassword, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.forgotPassword(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/verify-otp", userValidator.VerifyOtp, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.verifyOtp(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/change-forgot-password", userValidator.changeForgotPassword, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.changeForgotPassword(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/change-password", userValidator.changePassword, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.changePassword(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/verify-token", userValidator.verifyToken, async (req, res) => {
            try {
                let result = {}; //await userController.verifyToken({ ...req.body, ...req.query});
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/resend-otp", userValidator.resendOtp, async (req, res) => {
            try {
                let result = await userController_1.userController.resendOtp(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/user-list", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = {}; //await userController.userList({...req.query, ...req.body });
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/user-detail", userValidator.validateUserDetail, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.getUserDetails(req.query);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/delete/:userId", userValidator.validateDeleteUser, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.deleteUser(req.params, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/block/:userId", userValidator.validateBlockUser, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.blockUnblock(Object.assign(Object.assign({}, req.body), { userId: req.params.userId }), req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/bulk-block", userValidator.validateMultiBlock, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.multiBlockUnblock(req.body, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/logout", AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.logout(req.body, req.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.get("/address", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.listAddress(req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/address", userValidator.validateAddAddress, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.addAddress(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.delete("/address", userValidator.validateDeleteAddress, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.deleteAddress(req.query, req.body.userData);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/address", userValidator.validateEditAddress, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.updateAddress(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.put("/edit/admin", userValidator.validateEditUserByAdmin, AuthToken_1.auth.adminAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.updateUserByAdmin(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
    }
}
exports.UserRoute = UserRoute;
UserRoute.path = '/user';
//# sourceMappingURL=index.routes.js.map