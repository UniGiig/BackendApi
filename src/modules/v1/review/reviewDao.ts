import mongoose from "mongoose";
import { ReviewRequest } from "../../../interface/ReviewRequest";
import { BaseDao } from "../base";
import { IUser } from "../models";
import { MESSAGES } from "./reviewConstant";
import { IReview } from "./reviewModel";

export class ReviewDao extends BaseDao {

    private projectUser = { firstName: 1, lastName: 1, email: 1, isVirtual: 1, isInPerson: 1, address: 1, mobileNo: 1, profilePicture: 1, aboutYourSelf: 1, pushNotificationKey: 1, isPushNotification: 1 };

    async findReview(params) {
        return await this.findOne('reviewGigs', params, {}, {}, {})
    }

    async getGigsList(params) {
        try {
            const aggPipe: any = [];

            const match: any = { };
            
            if (params.userId) {
                match.userId = new mongoose.Types.ObjectId(params.userId);
            }

            if (params.gigId) {
                match.gigId = new mongoose.Types.ObjectId(params.gigId);
            }

            aggPipe.push({ $match: match });

            aggPipe.push({
                $lookup: {
                    from: "gigs",
                    let: { gigId: "$gigId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$gigId"] }]
                                }
                            }
                        }
                    ],
                    as: "gigs"
                }
            });

            aggPipe.push({
                $unwind: {
                    path: "$gigs",
                    preserveNullAndEmptyArrays: true
                }
            });

            aggPipe.push({
                $lookup: {
                    from: "users",
                    let: { userId: "$clientId" },
                    pipeline: [
                        {
                            "$match": {
                                "$expr": {
                                    "$and": [
                                        { "$eq": ["$_id", "$$userId"] }]
                                }
                            }
                        }, 
                        {
                            $project: this.projectUser
                        }
                    ],
                    as: "client"
                }
            });

            aggPipe.push({
                $unwind: {
                    path: "$client",
                    preserveNullAndEmptyArrays: true
                }
            });

            return await this.paginate("reviewGigs", aggPipe, params.limit, params.pageNo);
        } catch(error) {
            throw error;
        }
    }

    async recalculateRating(userId) {
        let aggPipe = [
            {
                $match: {
                    userId
                }
            },
            {
                $project: {
                    rating: 1
                }
            },
            {
                $group: {
                    _id: null,
                    rating: {
                        $sum: "$rating"
                    },
                    numRatings: {
                        $sum: 1
                    },
                    averageRating: {
                        $avg: "$rating"
                    },
                }
            }
        ];

        const results = await this.aggregate('reviewGigs', aggPipe, {})

        await this.updateOne('users', {
            _id: userId
        }, {
            averageRating: results[0].averageRating,
            numOfReviews: results[0].numRatings
        }, {})
        return results[0].averageRating
    }

    async getExistingReview(params: ReviewRequest.SubmitReview) {
        const existingReview: IReview = await this.findOne('reviewGigs', {
            clientId: params.userData._id,
            // If it's undefined, it won't go through in the request
            userId: params.studentId || undefined,
            gigId: params.gigId
        }, {}, {}, {})

        return existingReview;
    }

    async updateExistingRating(params: ReviewRequest.SubmitReview) {

        const query = {
            clientId: params.userData._id,
            // If it's undefined, it won't go through in the request
            userId: params.studentId || undefined,
            gigId: params.gigId
        };

        const update: any = {};
        update.rating = params.rating;
        update.review = params.review;

        return await this.updateOne("reviewGigs", query, update, {})
    }

    async saveRating(params: ReviewRequest.SubmitReview) {

        const data = {
            clientId: params.userData._id,
            userId: params.studentId,
            gigId: params.gigId,
            rating: params.rating,
            review: params.review
        };

        return await this.save("reviewGigs", data);
    }

    async updateRating(params) {
        const review = await this.findOne('reviewGigs', {
            _id: params.reviewId
        }, {}, {}, {})
        if (!review) {
            // return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
        }
        if (review.userId != params.userData._id) {
            // return Promise.reject(MESSAGES.ERROR.NO_SUCH_ITEM_EXISTS)
        }
        await this.updateOne('reviewGigs', {
            _id: params.reviewId
        }, {
            rating: params.rating,
            review: params.review
        }, {})
        return await this.recalculateRating(review.userId)
    }

    async applyRatingToStudent(params: { studentId: string; rating: number; }, existingRating?: number) {
        const user: IUser = await this.findOne("users", {
            _id: params.studentId
        }, {}, {}, {})

        if (!params.studentId) {
            // We should never get here
            return Promise.reject("No student id provided")
        }

        if (user.numOfReviews === 0) {
            user.numOfReviews = 1
            user.averageRating = params.rating
            user.save()
            return
        }

        if (existingRating) {
            user.averageRating = (user.averageRating * user.numOfReviews - existingRating + params.rating) / user.numOfReviews
            user.save()
            return
        }

        // Calculate sum of ratings and add new one. Then divide by new number(num of existing reviews + 1)
        user.averageRating = (user.averageRating * user.numOfReviews + params.rating) / (user.numOfReviews + 1)
        user.numOfReviews++;
        user.save();
    }
}

export const reviewDao = new ReviewDao()