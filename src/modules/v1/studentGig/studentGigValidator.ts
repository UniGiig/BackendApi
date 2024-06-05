import { Joi, celebrate } from "celebrate";
import { CONSTANT } from "../../../config"

export const validateGetApplicants = celebrate({
    query: {
        gigId: Joi.string().required(),
        search: Joi.string(),
        pageNo: Joi.number().min(1),
        limit: Joi.number().min(1)
    }
})

export const validateGetApplicant = celebrate({
    query: {
        gigId: Joi.string().required(),
        studentId: Joi.string().required()
    }
})

export const validateApply = celebrate({
    body: {
        gigId: Joi.string().required(),
        whyHireMe: Joi.string().required(),
        chatStatus: Joi.string().valid(
            CONSTANT.GIG_CHAT_STATUS.NO_COMMUNICATION,
            CONSTANT.GIG_CHAT_STATUS.CLIENT_MESSAGED,
            CONSTANT.GIG_CHAT_STATUS.STUDENT_MESSAGED,
            CONSTANT.GIG_CHAT_STATUS.ONGOING_COMMUNICATION
        ).optional()
    }
})

export const validateShowInterest = celebrate({
    body: {
        gigId: Joi.string().required(),
    }
})

export const validateGet = celebrate({
    query: {
        search: Joi.string(),
        pageNo: Joi.number().min(1),
        limit: Joi.number().min(1)
    }
})

// update chat status validator
// NOTE: Find better way to validate a list of values
export const validateUpdateChatStatus = celebrate({
    body: {
        gigId: Joi.string().required(),
        userId: Joi.string().required(),
        isClient: Joi.boolean().required()
    }
})
