import { Joi, celebrate } from "celebrate";

export const validateGetApplicants = celebrate({
    query: {
        gigId: Joi.string().required()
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
        gigId: Joi.string().required()
    }
})