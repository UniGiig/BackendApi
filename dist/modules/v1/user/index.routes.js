"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./userValidator");
const response_1 = require("../../../utils/response");
const userController_1 = require("./userController");
const AuthToken_1 = require("../../../middleware/AuthToken");
const userAccess_1 = require("../../../middleware/userAccess");
const userModel_1 = require("./userModel");
const config_1 = require("../../../config");
const UploadManager_1 = require("../../../lib/UploadManager");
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
        this.router.get("/student/isSetup", AuthToken_1.auth.UserAuth, userAccess_1.userAccess.userType(userModel_1.UserType.student), async (req, res) => {
            try {
                const result = await userController_1.userController.isStudentSetup(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (e) {
                (0, response_1.handleError)(res, e);
            }
        });
        this.router.post("/student/setup", userValidator.validateStudentSetup, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.userType(userModel_1.UserType.student), userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.INACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetup(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/setup/otp", userValidator.validateStudentSetupOtp, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.userType(userModel_1.UserType.student), userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.INACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetupOtp(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/setup/finish", userValidator.validateStudentSetupFinish, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.userType(userModel_1.UserType.student), userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.INACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetupFinish(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/profileInfo', userValidator.validateUserDetail, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.ACTIVE), async (req, res) => {
            try {
                const reqData = Object.assign(Object.assign({}, req.body), { userId: req.query.userId });
                const result = await userController_1.userController.userData(reqData);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/profilePic", AuthToken_1.auth.UserAuth, userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.ACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController.getProfilePic(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/profilePic", AuthToken_1.auth.UserAuth, userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.ACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController;
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/push/add", userValidator.validatePushKey, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const result = await userController_1.userController.addPushKey(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/upload', async (req, res, next) => {
            req.uploadDirName = "profilePics";
            req.uploadFileName = 'tmp';
            next();
        }, UploadManager_1.upload.single('avatar'), async (req, res, next) => {
            console.log(req.body);
            console.log('?');
            next();
        });
    }
}
exports.UserRoute = UserRoute;
UserRoute.path = '/user';
//# sourceMappingURL=index.routes.js.map