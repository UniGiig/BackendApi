import { Joi, celebrate } from "celebrate";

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
        whyHireMe: Joi.string().required()
    }
})

export const validateGet = celebrate({
    query: {
        search: Joi.string(),
        pageNo: Joi.number().min(1),
        limit: Joi.number().min(1)
    }
})
