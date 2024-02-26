import { Joi, celebrate } from "celebrate";

export const validateGetReviews = celebrate({
    query: {
        userId: Joi.string().optional(),
        gigId: Joi.string().optional()
    }
})

export const validateSubmitReview = celebrate({
    body: {
        rating: Joi.number().max(5).min(0).required(),
        review: Joi.string().allow(''),
        studentId: Joi.string(),
        gigId: Joi.string().required()
    }
})
