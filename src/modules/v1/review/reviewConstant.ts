import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
        REVIEWED: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "The gig has successfully been reviewed.",
            type: "REVIEWED"
        }
    },
    ERROR: {
        REVIEW_EXISTS: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "There is already a review at for the gig you are trying to review.",
            type: "REVIEW_EXISTS"
        }
    }
}