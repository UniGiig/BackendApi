import { BaseRoute } from '../../../routes/routes';
import * as userValidator from "./adminUserValidator";
import { handleError, sendResp } from "../../../utils/response";
import { adminUserController } from "./adminUserController";
import { auth } from "../../../middleware/AuthToken";
import * as tokenManager from "../../../utils/tokenManager";
export class AdminUserRoute extends BaseRoute {

    public static path = '/admin';
    private static instance: AdminUserRoute;

    private constructor() {
        super();
        this.init();
    }

    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!AdminUserRoute.instance) {
            AdminUserRoute.instance = new AdminUserRoute();
        }
        return AdminUserRoute.instance.router;
    }

    private init() {

        this.router.post("/login",
            userValidator.login,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.login(req.body)
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/profile",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.profile(req.body);
                    console.log(result);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/forgot-password",
            userValidator.forgotPassword,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.forgotPassword(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/change-password",
            userValidator.changePassword,
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.changePassword(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        

        this.router.post("/verify-token",
            userValidator.verifyToken,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.verifyToken({ ...req.body, ...req.query});
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.post("/change-forgot-password",
            userValidator.changeForgotPassword,
            async (req: any, res: any) => {
                try {
                    let tokenData = await tokenManager.verifyToken({ ...req.query, ...req.body }, "common");
                    
                    let result = await adminUserController.changeForgotPassword({ ...req.body, ...req.query, userData: {userId: tokenData.userId} });
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.get("/user-list",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.userList({...req.query, ...req.body });
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

        this.router.put("/logout",
            auth.adminAuth,
            async (req: any, res: any) => {
                try {
                    let result = await adminUserController.logout(req.body);
                    return sendResp(res, result);
                } catch (err) {
                    return handleError(res, err);
                }
        });

    }
}