import { Joi, celebrate } from "celebrate";

export const validateContact= celebrate({
    body: {
        name: Joi.string().optional(),
        email: Joi.string().optional(),
        message: Joi.string().optional()
    }
})
