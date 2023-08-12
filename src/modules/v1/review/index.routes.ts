import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as reviewValidator from "./reviewValidator";
import { handleError, sendResp } from "../../../utils/response";
import { reviewController } from "./reviewController";
import { userAccess } from "../../../middleware/userAccess";
import { CONSTANT } from "../../../config";
import { UserType } from "../models";

export class GigRoute extends BaseRoute {

    public static path = '/review'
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
            reviewValidator.validateGetReviews,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            (req, res) => {
                try {
                    const result = reviewController.getAllReviews(req.query);
                    sendResp(res, result);
                } catch (error) {
                    return handleError(res, error);
                }
            })

        this.router.post("/submit",
            reviewValidator.validateSubmitReview,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const result = await reviewController.submitReview(req.body);
                    sendResp(res, result)
                } catch (error) {
                    handleError(res, error)
                }
            }
        )
    }
}