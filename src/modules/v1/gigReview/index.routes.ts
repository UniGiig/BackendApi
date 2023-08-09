import { BaseRoute } from '../../../routes/routes';
import * as gigReviewValidator from "./gigReviewValidator";
import { handleError, sendResp } from "../../../utils/response";
import { gigReviewController } from "./gigReviewController";
import { auth } from "../../../middleware/AuthToken";
import { upload } from '../../../lib/UploadManager';
export class GigReviewRoute extends BaseRoute {

    public static path = '/gig-review';
    private static instance: GigReviewRoute;

    private constructor() {
        super();
        this.init();
    }

    static get router() {
        //applying singleton method to create only one instance of the router class
        if (!GigReviewRoute.instance) {
            GigReviewRoute.instance = new GigReviewRoute();
        }
        return GigReviewRoute.instance.router;
    }

    private init() {
        this.router.post("/",
            gigReviewValidator.addGigReview,
            auth.BasicAuth,
            async (req, res) => {
                try {
                    let result = await gigReviewController.addReview(req.body)
                    return sendResp(res, result)
                } catch (error) {
                    return handleError(res, error)
                }
            })
    }
}