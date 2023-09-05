import { ReviewRequest } from "../../../interface/ReviewRequest";
import { reviewDao } from "./reviewDao";
import { MESSAGES } from "./reviewConstant";
import { CONSTANT } from "../../../config";
import { IReview } from "./reviewModel";

export class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao.findLean('reviewGigs', {
                userId: params.userId
            }, {}, {})
            return reviews
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async submitReview(params: ReviewRequest.SubmitReview) {
        try {
            const previousReview = await reviewDao.getExistingReview(params);
            if (previousReview) {
                await reviewDao.updateExistingRating(params);

                await reviewDao.applyRatingToStudent({
                    studentId: params.studentId,
                    rating: params.rating
                });
            } else {

                await reviewDao.saveRating(params);
                await reviewDao.applyRatingToStudent({
                    studentId: params.studentId,
                    rating: params.rating
                });
            }

            return MESSAGES.SUCCESS.REVIEWED;
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const reviewController = new ReviewController();