import { auth } from "src/middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import { validatePostGig } from "./gigValidator";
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
            GigRoute.instance = new GigRoute
        }
        return GigRoute.instance.router
    }

    private init() {
        this.router.get("/",
            // validateGetGigs,
            async (req, res) => {
                try {
                    const docs = await gigController.getGigs(res.body)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/",
            validatePostGig,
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