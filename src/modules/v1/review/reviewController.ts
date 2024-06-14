import { ReviewRequest } from "../../../interface/ReviewRequest";
import { reviewDao } from "./reviewDao";
import { gigDao } from "../gig/gigDao";
import { MESSAGES } from "./reviewConstant";
import * as config from "./../../../config";
import { notificationDao } from "../notification";
import * as push from "../../../utils/notificationManager";
import { userDao } from "../user";
import { smsManager } from "./../../../lib/SmsManager";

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

            const gigDetails = await gigDao.getGigDetailsById({ Id: params.gigId });

            if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                params.rating = params.rating;
	            params.review = params.review;
            } else {
                params.userRating = params.rating;
	            params.userReview = params.review;
            }

            if (previousReview) {
                await reviewDao.updateExistingRating(params);

                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.rating
                    });
                }
            } else {

                const userNotification = {
                    senderId: gigDetails.userId,
                    receiverId: params.studentId,
                    title: "Gig Rating",
                    message: `UniGiig: ${params.userData.firstName} has rated you for ‘${gigDetails.title}’ gig.`,
                    type: config.CONSTANT.NOTIFICATION_TYPE.ONE_TO_ONE,
                    userType: config.CONSTANT.ACCOUNT_LEVEL.USER,
                    notificationType: config.CONSTANT.NOTIFICATIONS.GIG_RATED,
                    otherData: { ...params, ...gigDetails, ...{ gigId: params.gigId } }
                };
    
                // Notification to the user who is hired for Gig
                notificationDao.addNotification(userNotification);
                push.sendUserRequestPush(userNotification);

                if (config.SERVER.ENVIRONMENT !== "development" && params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    const student = await userDao.findUserById({ _id: params.studentId });
                    smsManager.studentGigRated(student.countryCode, student.mobileNo, gigDetails.title, params.userData.firstName);
                }


                await reviewDao.saveRating(params);
                if (params.userData.userType === config.CONSTANT.USER_TYPES.client) {
                    await reviewDao.applyRatingToStudent({
                        studentId: params.studentId,
                        rating: params.rating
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