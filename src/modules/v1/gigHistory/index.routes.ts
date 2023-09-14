import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as gigValidator from "./gigHistoryValidator";
import { handleError, sendResp } from "../../../utils/response";
import { gigHistoryController } from "./gigHistoryController";
import { userAccess } from "../../../middleware/userAccess";
import { UserType } from "../models";

export class GigHistoryRoute extends BaseRoute {

    public static path = '/gig-history'
    public static instance: GigHistoryRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!GigHistoryRoute.instance) {
            GigHistoryRoute.instance = new GigHistoryRoute()
        }
        return GigHistoryRoute.instance.router
    }

    private init() {

        this.router.get("/",
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = {}; //await gigHistoryController.addGigHistory(req.query)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

    }
}