import { Requirement, Status } from './gigModel';
import { Joi, celebrate } from "celebrate";

export const validatePostGig = celebrate({
    body: {
        title: Joi.string(),
        description: Joi.string(),
        category: Joi.string(),
        
        address: Joi.string(),
        
        requirement: Joi.number(),
        price: Joi.number(),
        isNegotiable: Joi.boolean(),
        isShowMobileNo: Joi.boolean(),
        isShowLocation: Joi.boolean(),
        location: Joi.string(),
        comment: Joi.string(),
    }
})

export const validatePostGigRequired = celebrate({
    body: {
        title: Joi.string().required(),
        description: Joi.string().required(),
        category: Joi.string().required(),
        
        address: Joi.string().required(),
        
        requirement: Joi.number().required(),
        price: Joi.number().required(),
        isNegotiable: Joi.boolean().required(),
        isShowMobileNo: Joi.boolean().required(),
        isShowLocation: Joi.boolean().required(),
        location: Joi.string().required(),
        comment: Joi.string().required(),
    }
})

// export const validateGetGigs = celebrate({

// })