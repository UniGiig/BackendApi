import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as reviewValidator from "./versionValidator";
import { handleError, sendResp } from "../../../utils/response";
import { versionController } from "./versionController";
import { userAccess } from "../../../middleware/userAccess";
import { CONSTANT } from "../../../config";
import { UserType } from "../models";
import { versionDao } from "./versionDao";

export class VersionRoute extends BaseRoute {

    public static path = '/version'
    public static instance: VersionRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!VersionRoute.instance) {
            VersionRoute.instance = new VersionRoute()
        }
        return VersionRoute.instance.router
    }

    private init() {
        this.router.get("/",
            reviewValidator.validateGetVersion,
            async (req, res) => {
                try {
                    const result = await versionController.getVersion({ ...req.query, ...req.body });
                    return sendResp(res, result);
                } catch (error) {
                    return handleError(res, error);
                }
            })

    }
}