import { ReviewRequest } from "../../../interface/ReviewRequest";
import { reviewDao } from "./reviewDao";
import { MESSAGES } from "./reviewConstant";
import { CONSTANT } from "../../../config";

export class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao.findLean('reviewGigs', {
                userId: params.studentId
            }, {}, {})
            return reviews
        } catch (error) {
            return Promise.reject(error);
        }
    }

    async submitReview(params: ReviewRequest.SubmitReview) {
        try {
            const existingReview = await reviewDao.findOne('reviewGigs', {
                clientId: params.userData._id,
                // If it's undefined, it won't go through in the request
                userId: params.studentId || undefined,
                gigId: params.gigId
            }, {}, {}, {})
            if (existingReview) {
                existingReview.rating = params.rating;
                existingReview.review = params.review;
                existingReview.save();
                return MESSAGES.SUCCESS.REVIEWED;
            }

            await reviewDao.save('reviewGigs', {
                clientId: params.userData._id,
                userId: params.studentId,
                gigId: params.gigId,
                rating: params.rating,
                review: params.review
            })
            return MESSAGES.SUCCESS.REVIEWED;
        } catch (error) {
            return Promise.reject(error);
        }
    }
}

export const reviewController = new ReviewController();