import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
        POST_GIG: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.CREATED,
            message: "Gig successfully posted",
            type: "POST_GIG"
        }
    },
    ERROR: {
        AUTH: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.BAD_REQUEST,
            message: "Invalid account",
            type: "AUTHENTICATION"
        }
    }
}