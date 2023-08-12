import { ReviewRequest } from "../../../interface/ReviewRequest";
import { BaseDao } from "../base";
import { IUser } from "../models";
import { MESSAGES } from "./reviewConstant";
import { IReview } from "./reviewModel";

export class ReviewDao extends BaseDao {
    async findReview(params) {
        return await this.findOne('reviewGigs', params, {}, {}, {})
    }

    async recalculateReview(userId) {
        const reviews = await this.findLean('reviewGigs', {
            userId,
        }, {
            rating: 1
        }, {})

        const sum = reviews.reduce((x, y) => x + y.rating, 0)

        await this.updateOne('users', {
            _id: userId
        }, {
            averageRating: sum/reviews.length,
            numOfReviews: reviews.length,
        }, {})
    }

    async submitReview(params: Required<ReviewRequest.SubmitReview>) {
        await reviewDao.save('reviewGigs', {
            clientId: params.userData._id,
            userId: params.studentId,
            gigId: params.gigId,
            rating: params.rating,
            review: params.review
        })

        const user: IUser = await this.findOne("users", {
            _id: params.studentId
        }, {}, {}, {})

        if (user.numOfReviews === 0) {
            user.numOfReviews = 1
            user.averageRating= params.rating
            user.save()
            return
        }

        // Calculate sum of ratings and add new one. Then divide by new number(num of existing reviews + 1)
        user.averageRating =  (user.averageRating * user.numOfReviews + params.rating) / (user.numOfReviews + 1)
        user.numOfReviews++;
    }
}

export const reviewDao = new ReviewDao()