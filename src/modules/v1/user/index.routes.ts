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

        this.router.post("/signup",
            userValidator.validateSignup,
            async (req: any, res: any) => {
                try {
                    let result = await userController.signup(req.body)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/login",
            userValidator.validateLogin,
            async (req: any, res: any) => {
                try {
                    let result = await userController.login(req.body)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        /** 
         *@URL login/otp - Login With OTP
         *@Description : This api is to login with otp to verify the otp and will return the access toekn 
         */
        this.router.post("/login/otp",
            userValidator.validateLoginWithOtp,
            auth.BasicAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.loginWithOtp(req.body)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/profile",
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.profile(req.body.userData);
                    console.log(result);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/forgot-password",
            userValidator.forgotPassword,
            auth.BasicAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.forgotPassword(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/verify-otp",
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

        this.router.post("/change-forgot-password",
            userValidator.changeForgotPassword,
            auth.BasicAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.changeForgotPassword(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });
        

        this.router.post("/change-password",
            userValidator.changePassword,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.changePassword(req.body, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        

        this.router.post("/verify-token",
            userValidator.verifyToken,
            async (req: any, res: any) => {
                try {
                    let result = {};//await userController.verifyToken({ ...req.body, ...req.query});
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/resend-otp",
            userValidator.resendOtp,
            async (req: any, res: any) => {
                try {
                    let result = await userController.resendOtp(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/user-list",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = {}; //await userController.userList({...req.query, ...req.body });
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/user-detail",
            userValidator.validateUserDetail,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.getUserDetails(req.query);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.delete("/delete/:userId",
            userValidator.validateDeleteUser,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.deleteUser(req.params, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/block/:userId",
            userValidator.validateBlockUser,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.blockUnblock({ ...req.body, userId: req.params.userId }, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/bulk-block",
            userValidator.validateMultiBlock,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.multiBlockUnblock(req.body, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/logout",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.logout(req.body, req.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/address",
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.listAddress(req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/address",
            userValidator.validateAddAddress,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.addAddress(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.delete("/address",
            userValidator.validateDeleteAddress,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.deleteAddress(req.query, req.body.userData);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/address",
            userValidator.validateEditAddress,
            auth.UserAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.updateAddress(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/edit/admin",
            userValidator.validateEditUserByAdmin,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await userController.updateUserByAdmin(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

    }
}