"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewController = exports.ReviewController = void 0;
const reviewDao_1 = require("./reviewDao");
const reviewConstant_1 = require("./reviewConstant");
const config = require("./../../../config");
class ReviewController {
    async getAllReviews(params) {
        try {
            const reviews = await reviewDao_1.reviewDao.getGigsList(params);
            return config.MESSAGES.SUCCESS.RESPONSE(reviews);
        }
        catch (error) {
            return Promise.reject(error);
        }
    }
    async submitReview(params) {
        try {
            const previousReview = await reviewDao_1.reviewDao.getExistingReview(params);
            if (previousReview) {
                await reviewDao_1.reviewDao.updateExistingRating(params);
                await reviewDao_1.reviewDao.applyRatingToStudent({
                    studentId: params.studentId,
                    rating: params.rating
                });
            }
            else {
                await reviewDao_1.reviewDao.saveRating(params);
                await reviewDao_1.reviewDao.applyRatingToStudent({
                    studentId: params.studentId,
                    rating: params.rating
                });
            }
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