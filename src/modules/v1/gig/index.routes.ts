import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as gigValidator from "./gigValidator";
import { handleError, sendResp } from "../../../utils/response";
import { gigController } from "./gigController";

export class GigRoute extends BaseRoute {

    public static path = '/gig'
    public static instance: GigRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!GigRoute.instance) {
            GigRoute.instance = new GigRoute()
        }
        return GigRoute.instance.router
    }

    private init() {
        this.router.get("/",
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getGigs(req.body)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/",
            gigValidator.validatePostGigRequired,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const newDoc = await gigController.postGig(req.body)
                    sendResp(res, newDoc)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )
    }
}