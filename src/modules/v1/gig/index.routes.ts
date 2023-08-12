import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as gigValidator from "./gigValidator";
import { handleError, sendResp } from "../../../utils/response";
import { gigController } from "./gigController";
import { userAccess } from "../../../middleware/userAccess";
import { CONSTANT } from "../../../config";
import { UserType } from "../models";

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
        // Get all the gigs - used on student home page
        this.router.get("/",
            gigValidator.validateGetGig,
            auth.UserAuth,
            async (req, res) => {
                try {
                    const docs = await gigController.getGigs(req.query)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.get("/mine",
            auth.UserAuth,
            userAccess.userType(UserType.client),
            async (req, res) => {
                try {
                    console.log(req.body)
                    const docs = await gigController.getMyGigs(req.body)
                    sendResp(res, docs)
                } catch (error) {
                    handleError(res, error)
                }
            })

        this.router.post("/",
            gigValidator.validatePostGigRequired,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const newDoc = await gigController.postGig(req.body)
                    sendResp(res, newDoc)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )

        this.router.post("/hire",
            gigValidator.validateHireApplicant,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
        async (req, res) => {
            try {
                const result = await gigController.hireApplicant(req.body)
                sendResp(res, result)
            } catch (error) {
                handleError(res, error)
            }
        })
    }
}