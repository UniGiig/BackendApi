import { BaseRoute } from '../../../routes/routes';
import * as userValidator from "./userValidator";
import { handleError, sendResp } from "../../../utils/response";
import { userController } from "./userController";
import { auth } from "../../../middleware/AuthToken";
import * as tokenManager from "../../../utils/tokenManager";
import { studentApplied } from '../../../lib/NotificationManager';
import { gigDao } from '../gig';
import { userDao } from './userDao';
import { MESSAGES } from './userConstant';
import { userAccess } from 'src/middleware/userAccess';
import { UserType } from './userModel';
import { CONSTANT } from 'src/config';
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
            userValidator.StudentSignup,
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
            userValidator.VerifyEmailOtp,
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
            userValidator.ClientSignup,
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
            userValidator.VerifyOtp,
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
            userValidator.StudentSignup,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.studentLogin(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/student/setup",
            userValidator.validateStudentSetup,
            auth.UserAuth,
            userAccess.userType(UserType.student),
            userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
            async (req, res) => {
                try {
                    const result = userController.studentSetup(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/student/setup/otp",
            userValidator.validateStudentSetupOtp,
            auth.UserAuth,
            userAccess.userType(UserType.student),
            userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
            async (req, res) => {
                try {
                    const result = userController.studentSetup(req.body)
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/student/setup/finish",
            userValidator.validateStudentSetupFinish,
            auth.UserAuth,
            userAccess.userType(UserType.student),
            userAccess.allowList(CONSTANT.STATUS.INACTIVE), 
            async (req, res) => {
                try {
                    const result = userController.studentSetup(req.body)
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

        // These routes are just for testing. I feel like there is no harm in keeping it for now. 
        // In future use, this would go to admin with validation, a user controller file, and a request type.
        this.router.post("/qwertyuiop/testing/push", 
            auth.UserAuth, 
            async (req, res) => {
                try {
                    const gig = await gigDao.findOneLean('gigs', {_id: req.body.id}, {}, {})
                    studentApplied(req.body.userData.pushNotificationKey, req.body.userData.platform, gig)
                    sendResp(res, {})
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/qwertyuiop/testing/list", 
            auth.BasicAuth,
            async (req, res) => {
                try {
                    const users = await userDao.findLean('users', {}, {}, {})
                    sendResp(res, users)
                } catch (error) {
                    handleError(res, error)
                }
            })
    }
}