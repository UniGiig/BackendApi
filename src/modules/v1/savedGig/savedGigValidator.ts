import { Joi, celebrate } from "celebrate";

export const validateSaveGig = celebrate({
    body: {
        gigId: Joi.string().required()
    }
})
