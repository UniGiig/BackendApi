import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
        STUDENT_APPLIED: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.UPDATED,
            message: "User successfully applied",
            type: "STUDENT_APPLIED"
        }
    },
    ERROR: {
        STUDENT_ALREADY_APPLIED: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "User has already applied",
            type: "STUDENT_ALREADY_APPLIED"
        },
        NO_SUCH_ITEM_EXISTS: {
            // It isn't price, but they still mismatched user data, so it's the same status code.
            statusCode: CONSTANT.HTTP_STATUS_CODE.NO_CONTENT,
            message: "No such item exists",
            type: "NO_SUCH_ITEM_EXISTS"
        }
    }
}