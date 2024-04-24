import { ReviewRequest } from "../../../interface/ReviewRequest";
import { reviewDao } from "./reviewDao";
import { MESSAGES } from "./reviewConstant";
import * as config from "./../../../config";
export class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao.getGigsList(params);

            return config.MESSAGES.SUCCESS.RESPONSE(reviews);
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async submitReview(params: ReviewRequest.SubmitReview) {
        try {
            const previousReview = await reviewDao.getExistingReview(params);
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                params.clientRating = params.rating;
	            params.clientReview = params.review;
            } else {
                params.userRating = params.rating;
	            params.userReview = params.review;
            }

            if (previousReview) {
                await reviewDao.updateExistingRating(params);

                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.clientRating
                    });
                }
            } else {

                await reviewDao.saveRating(params);
                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.clientRating
                    });
                }
            }

            return MESSAGES.SUCCESS.REVIEWED;
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const reviewController = new ReviewController();