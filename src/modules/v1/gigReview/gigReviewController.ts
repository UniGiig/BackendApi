import * as config from "../../../config";
import * as userConstant from "./gigReviewConstant";
import { GigReview } from "../../../interface";
import { gigReviewDao } from "./gigReviewDao";

import * as appUtils from "../../../utils/appUtils";
import { MESSAGES } from "./gigReviewConstant";

export class GigReviewController {
    async addReview(params: GigReview.addGigReview) {
        try {

            return userConstant.MESSAGES.SUCCESS.RESPONSE({})
        } catch (err) {
            return Promise.reject(err)
        }
    }
}

export const gigReviewController = new GigReviewController();