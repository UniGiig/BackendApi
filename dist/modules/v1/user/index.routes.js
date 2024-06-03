"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoute = void 0;
const routes_1 = require("../../../routes/routes");
const userValidator = require("./userValidator");
const response_1 = require("../../../utils/response");
const userController_1 = require("./userController");
const AuthToken_1 = require("../../../middleware/AuthToken");
const userAccess_1 = require("../../../middleware/userAccess");
const config_1 = require("../../../config");
const message_constant_1 = require("../../../config/message.constant");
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
        // sample get request I will eventualy remove; for testing...
        // this.router.get("/",
        // async (req, res) => {
        //     try {
        //         let result = {message: "get for /user works path"}
        //         return sendResp(res, result)
        //     } catch (error) {
        //         return handleError(res, error)
        //     }
        // })
        this.router.post("/student/signup", userValidator.studentSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                console.log('at note for this running... ');
                let result = await userController_1.userController.studentSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/email/verify", userValidator.verifyEmailOtp, AuthToken_1.auth.UserAuth, async (req, res) => {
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
        this.router.post("/client/signup", userValidator.clientSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.clientSignup(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (err) {
                return (0, response_1.handleError)(res, err);
            }
        });
        this.router.post("/otp/verify", userValidator.verifyOtp, AuthToken_1.auth.UserAuth, async (req, res) => {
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
        this.router.post("/student/login", userValidator.studentSignup, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                console.log("trying student login: ");
                let result = await userController_1.userController.studentLogin(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.get("/student/isSetup", AuthToken_1.auth.UserAuth, 
        //userAccess.userType(UserType.student),
        async (req, res) => {
            try {
                const result = await userController_1.userController.isStudentSetup(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (e) {
                (0, response_1.handleError)(res, e);
            }
        });
        this.router.post("/student/setup", userValidator.validateStudentSetup, AuthToken_1.auth.UserAuth, 
        //userAccess.userType(UserType.student),
        //userAccess.allowList(CONSTANT.STATUS.INACTIVE),
        async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetup(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/setup/otp", userValidator.validateStudentSetupOtp, AuthToken_1.auth.UserAuth, 
        //userAccess.userType(UserType.student),
        //userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
        async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetupOtp(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post("/student/setup/finish", userValidator.validateStudentSetupFinish, AuthToken_1.auth.UserAuth, 
        //userAccess.userType(UserType.student),
        //userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
        async (req, res) => {
            try {
                const result = await userController_1.userController.studentSetupFinish(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/profileInfo', userValidator.validateUserDetail, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const reqData = Object.assign(Object.assign({}, req.body), { userId: req.query.userId });
                const result = await userController_1.userController.userData(reqData);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.put('/profile', userValidator.validateProfile, AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const result = await userController_1.userController.updateUserProfile(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        // this.router.get("/profilePic",
        //     auth.UserAuth,
        //     userAccess.allowList(CONSTANT.STATUS.ACTIVE),
        //     async (req, res) => {
        //         try {
        //             const result = await userController.getProfilePic(req.body);
        //             sendResp(res, result)
        //         } catch (error) {
        //             handleError(res, error)
        //         }
        //     })
        this.router.post("/profilePic", userValidator.validateAddProfilePic, AuthToken_1.auth.UserAuth, userAccess_1.userAccess.allowList(config_1.CONSTANT.STATUS.ACTIVE), async (req, res) => {
            try {
                const result = await userController_1.userController.saveProfilePic(req.body);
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
        this.router.put("/account/close", AuthToken_1.auth.UserAuth, async (req, res) => {
            try {
                const result = await userController_1.userController.closeAccount(req.body);
                (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/student/request-reset-password', userValidator.requestResetPassword, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.requestForResetPassword(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/student/verify-reset-password-otp', userValidator.verifyResetPasswordOTP, AuthToken_1.auth.BasicAuth, async (req, res) => {
            try {
                let result = await userController_1.userController.verifyResetPasswordOTP(req.body);
                return (0, response_1.sendResp)(res, result);
            }
            catch (error) {
                return (0, response_1.handleError)(res, error);
            }
        });
        this.router.post('/student/reset-password', userValidator.resetPassword, async (req, res) => {
            try {
                let token = req.headers['authorization'];
                if (!token) {
                    return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.SESSION_TOKEN_NOT_PROVIDED);
                }
                console.log("token =>", token);
                token = token.toString().replace("Bearer", " ").trim();
                if (!token) {
                    return (0, response_1.sendResp)(res, message_constant_1.MESSAGES.ERROR.INVALID_SESSION_TOKEN);
                }
                console.log("final token =>", token);
                let result = await userController_1.userController.resetPasswordByOTPEmail(token, req.body);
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