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
            if (await reviewDao.updateRatingIfExists(params)) {
                return MESSAGES.SUCCESS.REVIEWED;
            }

            await reviewDao.save('reviewGigs', {
                clientId: params.userData._id,
                userId: params.studentId,
                gigId: params.gigId,
                rating: params.rating,
                review: params.review
            })
            await reviewDao.applyRatingToStudent({
                studentId: params.studentId,
                rating: params.rating
            });
            return MESSAGES.SUCCESS.REVIEWED;
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const reviewController = new ReviewController();