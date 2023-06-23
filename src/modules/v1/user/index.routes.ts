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

        this.router.post("/email/create",
            userValidator.CreateEmailOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.createEmailOtp(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/email/verify",
            userValidator.VerifyEmailOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.verifyEmailOtp(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/otp/create", 
            userValidator.CreateOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.createOtp(req.body);
                    return sendResp(res, result)
                } catch (err) {
                    return handleError(res, err)
                }
        })

        this.router.post("/otp/verify",
            userValidator.VerifyOtp,
            auth.BasicAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.verifyOtp(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });
// /* This line can be uncommented
        this.router.post("/email2/create",
            userValidator.CreateEmailOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.createNewEmailOtp(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/email2/verify",
            userValidator.VerifyEmailOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.verifyNewEmailOtp(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })

        this.router.post("/otp2/create", 
            userValidator.CreateOtp,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await userController.createNewOtp(req.body);
                    return sendResp(res, result)
                } catch (err) {
                    return handleError(res, err)
                }
        })

        this.router.post("/otp2/verify",
            userValidator.VerifyOtp,
            auth.BasicAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.verifyNewOtp(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });
        // */ This line cannot be uncommented

        this.router.post("/student/signup",
            userValidator.validateFinishStudentSignup,
            async (req: any, res: any) => {

            })

        this.router.post("/client/signup",
            userValidator.validateFinishClientSignup,
            async (req: any, res: any) => {
                try {
                    // let result = await userController.
                } catch (error) {
                    return handleError(res, error)
                }
            })
    }
}