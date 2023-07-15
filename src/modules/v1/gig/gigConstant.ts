import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
        POST_GIG: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.CREATED,
            message: "Gig successfully posted",
            type: "POST_GIG"
        },
        STUDENT_APPLIED: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "User successfully applied",
            type: "STUDENT_APPLIED"
        }
    },
    ERROR: {
        AUTH: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Invalid account",
            type: "AUTHENTICATION"
        },
        STUDENT_ALREADY_APPLIED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "User has already applied",
            type: "STUDENT_ALREADY_APPLIED"
        }
    }
}