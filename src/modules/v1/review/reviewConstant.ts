import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
    },
    ERROR: {
        REVIEW_EXISTS: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "There is already a review at for the gig you are trying to review.",
            type: "REVIEW_EXISTS"
        }
    }
}