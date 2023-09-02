"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewController = exports.ReviewController = void 0;
const reviewDao_1 = require("./reviewDao");
const reviewConstant_1 = require("./reviewConstant");
class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao_1.reviewDao.findLean('reviewGigs', {
                userId: params.userId
            }, {}, {});
            return reviews;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async submitReview(params) {
        try {
            if (await reviewDao_1.reviewDao.updateRatingIfExists(params)) {
                return reviewConstant_1.MESSAGES.SUCCESS.REVIEWED;
            }
            await reviewDao_1.reviewDao.save('reviewGigs', {
                clientId: params.userData._id,
                userId: params.studentId,
                gigId: params.gigId,
                rating: params.rating,
                review: params.review
            });
            await reviewDao_1.reviewDao.applyRatingToStudent({
                studentId: params.studentId,
                rating: params.rating
            });
            return reviewConstant_1.MESSAGES.SUCCESS.REVIEWED;
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
}
exports.ReviewController = ReviewController;
exports.reviewController = new ReviewController();
//# sourceMappingURL=reviewController.js.map