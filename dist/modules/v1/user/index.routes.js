"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./userValidator");
const response_1 = require("../../../utils/response");
const userController_1 = require("./userController");
const AuthToken_1 = require("../../../middleware/AuthToken");
const NotificationManager_1 = require("../../../lib/NotificationManager");
const gig_1 = require("../gig");
const userDao_1 = require("./userDao");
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
        this.router.post("/student/login", userValidator.StudentSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.studentLogin(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/setup", userValidator.validateStudentSetup);
        this.router.post("/push/add", userValidator.validatePushKey, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const result = await userController_1.userController.addPushKey(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // These routes are just for testing. I feel like there is no harm in keeping it for now. 
        // In future use, this would go to admin with validation, a user controller file, and a request type.
        this.router.post("/qwertyuiop/testing/push", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const gig = await gig_1.gigDao.findOneLean('gigs', { _id: req.body.id }, {}, {});
                (0, NotificationManager_1.studentApplied)(req.body.userData.pushNotificationKey, req.body.userData.platform, gig);
                (0, response_1.sendResp)(res, {});
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/qwertyuiop/testing/list", AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                const users = await userDao_1.userDao.findLean('users', {}, {}, {});
                (0, response_1.sendResp)(res, users);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
    }
}
exports.UserRoute = UserRoute;
UserRoute.path = '/user';
//# sourceMappingURL=index.routes.js.map