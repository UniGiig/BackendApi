import { auth } from "../../../middleware/AuthToken";
import { BaseRoute } from "../../../routes/routes";
import * as reviewValidator from "./reviewValidator";
import { handleError, sendResp } from "../../../utils/response";
import { reviewController } from "./reviewController";
import { userAccess } from "../../../middleware/userAccess";
import { CONSTANT } from "../../../config";
import { UserType } from "../models";
import { reviewDao } from "./reviewDao";

export class ReviewRoute extends BaseRoute {

    public static path = '/review'
    public static instance: ReviewRoute;

    private constructor() {
        super()
        this.init()
    }

    static get router() {
        if (!ReviewRoute.instance) {
            ReviewRoute.instance = new ReviewRoute()
        }
        return ReviewRoute.instance.router
    }

    private init() {
        this.router.get("/",
            reviewValidator.validateGetReviews,
            auth.UserAuth,
            userAccess.activeUserType(UserType.client),
            async (req, res) => {
                try {
                    const result = await reviewController.getAllReviews(req.query);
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

        // this.router.get("/recalc",
        //     async (req, res) => {
        //         try {                    
        //             const result = await reviewDao.recalculateRating(req.body.t);
        //             sendResp(res, result)
        //         } catch (error) {
        //             handleError(res, error)
        //         }
        //     }
        // )
    }
}