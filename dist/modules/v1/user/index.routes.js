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
const userConstant_1 = require("./userConstant");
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
        this.router.post("/student/login", userValidator.StudentSignup, async (req, res) => {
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
                const key = req.body.pushKey;
                await userDao_1.userDao.updateUser({ isPushNotification: true, pushNotificationKey: key }, req.body.userData);
                (0, response_1.sendResp)(res, userConstant_1.MESSAGES.SUCCESS.UPDATED);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/qwertyuiop/testing/push", AuthToken_1.auth.UserAuth, async (req, res) => {
            const gig = await gig_1.gigDao.findOne('gigs', { _id: req.body.id }, {}, {}, {});
            (0, NotificationManager_1.studentApplied)(req.body.userData.pushNotificationKey, req.body.userData.platform, gig);
        });
    }
}
exports.UserRoute = UserRoute;
UserRoute.path = '/user';
//# sourceMappingURL=index.routes.js.map