"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewController = exports.ReviewController = void 0;
const reviewDao_1 = require("./reviewDao");
const gigDao_1 = require("../gig/gigDao");
const reviewConstant_1 = require("./reviewConstant");
const config = require("./../../../config");
const notification_1 = require("../notification");
const push = require("../../../utils/notificationManager");
const user_1 = require("../user");
const SmsManager_1 = require("./../../../lib/SmsManager");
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
            const gigDetails = await gigDao_1.gigDao.getGigDetailsById({ Id: params.gigId });
            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                params.rating = params.rating;
                params.review = params.review;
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
                        rating: params.rating
                    });
                }
            }
            else {
                const userNotification = {
                    senderId: gigDetails.userId,
                    receiverId: params.studentId,
                    title: "Gig Rating",
                    message: `UniGiig: ${params.userData.firstName} has rated you for ‘${gigDetails.title}’ gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_RATED,
                    otherData: Object.assign(Object.assign(Object.assign({}, params), gigDetails), { gigId: params.gigId })
                };
                // Notification to the user who is hired for Gig
                notification_1.notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);
                if (config.SERVER.ENVIRONMENT !== "development" && params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    const student = await user_1.userDao.findUserById({ _id: params.studentId });
                    SmsManager_1.smsManager.studentGigRated(student.countryCode, student.mobileNo, gigDetails.title, params.userData.firstName);
                }
                await reviewDao_1.reviewDao.saveRating(params);
                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao_1.reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.rating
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