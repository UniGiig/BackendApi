"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewController = exports.ReviewController = void 0;
const reviewDao_1 = require("./reviewDao");
const reviewConstant_1 = require("./reviewConstant");
class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao_1.reviewDao.findLean('reviewGigs', {
                userId: params.studentId
            }, {}, {});
            return reviews;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async submitReview(params) {
        try {
            const existingReview = await reviewDao_1.reviewDao.findOne('reviewGigs', {
                clientId: params.userData._id,
                // If it's undefined, it won't go through in the request
                userId: params.studentId || undefined,
                gigId: params.gigId
            }, {}, {}, {});
            if (existingReview) {
                return reviewConstant_1.MESSAGES.ERROR.REVIEW_EXISTS;
            }
            await reviewDao_1.reviewDao.save('reviewGigs', {
                clientId: params.userData._id,
                userId: params.studentId,
                gigId: params.gigId,
                rating: params.rating,
                review: params.review
            });
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.ReviewController = ReviewController;
exports.reviewController = new ReviewController();
//# sourceMappingURL=reviewController.js.map