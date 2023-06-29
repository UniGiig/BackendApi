import { BaseRoute } from '../../../routes/routes';
import * as userValidator from "./userValidator";
import { handleError, sendResp } from "../../../utils/response";
import { userController } from "./userController";
import { auth } from "../../../middleware/AuthToken";
import * as tokenManager from "../../../utils/tokenManager";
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
        
        // Next stage: Login
        this.router.post("/student/login", 
            userValidator.StudentSignup,
            async (req, res) => {
                try {
                    let result = await userController.finishClientSignup(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })
    }
}