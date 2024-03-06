import { BaseRoute } from '../../../routes/routes';
import * as userValidator from "./userValidator";
import { handleError, sendResp } from "../../../utils/response";
import { userController } from "./userController";
import { auth } from "../../../middleware/AuthToken";
import { userAccess } from '../../../middleware/userAccess';
import { UserType } from './userModel';
import { CONSTANT } from '../../../config';
export class UserRoute extends BaseRoute {

    public static path = '/user';
    private static instance: UserRoute;

    private constructor() {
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

    private init() {
        this.router.post("/student/signup",
            userValidator.studentSignup,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.studentSignup(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/email/verify",
            userValidator.verifyEmailOtp,
            auth.UserAuth,
            async (req, res) => {
                try {
                    let result = await userController.verifyEmailOtp(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/student/signup/finish",
            userValidator.validateFinishStudentSignup,
            auth.UserAuth,
            async (req, res) => {
                try {
                    let result = await userController.finishStudentSignup(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/client/signup",
            userValidator.clientSignup,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.clientSignup(req.body);
                    return sendResp(res, result)
                } catch (err) {
                    return handleError(res, err)
                }
            })

        this.router.post("/otp/verify",
            userValidator.verifyOtp,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.verifyOtp(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
            });

        this.router.post("/client/signup/finish",
            userValidator.validateFinishClientSignup,
            auth.UserAuth,
            async (req, res) => {
                try {
                    let result = await userController.finishClientSignup(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })


        this.router.post("/student/login",
            userValidator.studentSignup,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.studentLogin(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.get("/student/isSetup",
            auth.UserAuth,
            //userAccess.userType(UserType.student),
            async (req, res) => {
                try {
                    const result = await userController.isStudentSetup(req.body)
                    sendResp(res, result)
                } catch (e) {
                    handleError(res, e)
                }
            })

        this.router.post("/student/setup",
            userValidator.validateStudentSetup,
            auth.UserAuth,
            //userAccess.userType(UserType.student),
            //userAccess.allowList(CONSTANT.STATUS.INACTIVE),
            async (req, res) => {
                try {
                    const result = await userController.studentSetup(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/student/setup/otp",
            userValidator.validateStudentSetupOtp,
            auth.UserAuth,
            //userAccess.userType(UserType.student),
            //userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
            async (req, res) => {
                try {
                    const result = await userController.studentSetupOtp(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/student/setup/finish",
            userValidator.validateStudentSetupFinish,
            auth.UserAuth,
            //userAccess.userType(UserType.student),
            //userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
            async (req, res) => {
                try {
                    const result = await userController.studentSetupFinish(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post('/profileInfo',
            userValidator.validateUserDetail,
            auth.UserAuth,
            //userAccess.allowList(CONSTANT.STATUS.ACTIVE),
            async (req, res) => {
                try {
                    const reqData = {
                        ...req.body,
                        userId: req.query.userId
                    }
                    const result = await userController.userData(reqData)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.put('/profile',
            userValidator.validateProfile,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const result = await userController.updateUserProfile(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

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

        this.router.post("/profilePic",
            userValidator.validateAddProfilePic,
            auth.UserAuth,
            userAccess.allowList(CONSTANT.STATUS.ACTIVE),
            async (req, res) => {
                try {
                    const result = await userController.saveProfilePic(req.body);
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/push/add",
            userValidator.validatePushKey,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const result = await userController.addPushKey(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })
        
        this.router.put("/account/close",
            auth.UserAuth,
            async (req, res) => {
                try {
                    const result = await userController.closeAccount(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post('/student/request-reset-password', 
            userValidator.requestResetPassword,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.requestForResetPassword(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            }
        )
        this.router.post('/student/reset-password', 
            userValidator.resetPassword,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.resetPasswordByOTPEmail(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            }
        )
    }
}