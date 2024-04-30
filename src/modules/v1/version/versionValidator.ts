import { Joi, celebrate } from "celebrate";

export const validateGetVersion = celebrate({
    query: {
        version: Joi.string().optional(),
        deviceType: Joi.string().optional()
    }
})

