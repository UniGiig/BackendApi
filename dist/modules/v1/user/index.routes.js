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
        this.router.post("/student/signup", userValidator.StudentSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.studentSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/email/verify", userValidator.VerifyEmailOtp, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.verifyEmailOtp(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/signup/finish", userValidator.validateFinishStudentSignup, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.finishStudentSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/client/signup", userValidator.ClientSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.clientSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/otp/verify", userValidator.VerifyOtp, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.verifyOtp(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/client/signup/finish", userValidator.validateFinishClientSignup, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.finishClientSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        // Next stage: Login
        this.router.post("/student/login", userValidator.StudentSignup, async (req, res) => {
            try {
                let result = await userController_1.userController.finishClientSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.UserRoute = UserRoute;
UserRoute.path = '/user';
//# sourceMappingURL=index.routes.js.map