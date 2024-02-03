import { CONSTANT } from "../../../config"

export const MESSAGES = {
    SUCCESS: {
        
    },
    ERROR: {
        INVALID_DATA: {
            statusCode: CONSTANT.HTTP_STATUS_CODE.PRICE_MISMATCHED,
            message: "The data provided is invalid",
            type: "INVALID_DATA"
        }
    }
}