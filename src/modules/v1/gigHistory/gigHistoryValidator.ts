import { Joi, celebrate } from "celebrate";

export const validateGigHistory = celebrate({
    body: {
        gigId: Joi.string().required()
    }
})
