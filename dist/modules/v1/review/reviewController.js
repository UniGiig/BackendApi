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
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                params.clientRating = params.rating;
                params.clientReview = params.review;
            }
            else {
                params.userRating = params.rating;
                params.userReview = params.review;
            }
            if (previousReview) {
                await reviewDao_1.reviewDao.updateExistingRating(params);
                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao_1.reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.clientRating
                    });
                }
            }
            else {
                await reviewDao_1.reviewDao.saveRating(params);
                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao_1.reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.clientRating
                    });
                }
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