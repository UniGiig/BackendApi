import { Joi, celebrate } from "celebrate";

export const validatePaginationInput = celebrate({
    query: {
        search: Joi.string(),
        pageNo: Joi.number().min(1),
        limit: Joi.number().min(1)
    }
})

export const validatePostGigRequired = celebrate({
    body: {
        title: Joi.string().required(),
        description: Joi.string(),
        category: Joi.string().required(),
        
        address: Joi.string().optional().allow(""),
        isVirtual: Joi.bool().required(),
        isInPerson: Joi.bool().required(),
        
        price: Joi.number().required(),
        isPriceNegotiable: Joi.boolean(),

        isShowMobileNo: Joi.boolean().required(),
        isShowLocation: Joi.boolean().required(),

        comment: Joi.string().allow(""),

        dateTime: Joi.string().required(),
        endDateTime: Joi.string().required(),
        isDateTimeFlexible: Joi.boolean().required(),
        recurringType: Joi.string().required(),
        
        duration: Joi.string().optional()
    }
})

export const validateRescheduleGig = celebrate({
    body: {
        gigId: Joi.string(),

        title: Joi.string().required(),
        description: Joi.string(),
        category: Joi.string().required(),
        
        address: Joi.string().optional().allow(""),
        isVirtual: Joi.bool().required(),
        isInPerson: Joi.bool().required(),
        
        price: Joi.number().required(),
        isPriceNegotiable: Joi.boolean(),

        isShowMobileNo: Joi.boolean().required(),
        isShowLocation: Joi.boolean().required(),

        comment: Joi.string().allow(""),
        
        reason: Joi.string().allow(""),

        dateTime: Joi.string().required(),
        endDateTime: Joi.string().required(),
        isDateTimeFlexible: Joi.boolean().required(),
        recurringType: Joi.string().required()
    }
})

export const validateGetGig = celebrate({
    query: {
        id: Joi.string(),
        search: Joi.string(),
        limit: Joi.number().optional(),
        pageNo: Joi.number().optional(),
        isVirtual: Joi.boolean().optional(),
        isInPerson: Joi.boolean().optional()
    }
})

export const validateUpdateGig = celebrate({
    body: {
        Id: Joi.string(),

        title: Joi.string().required(),
        description: Joi.string(),
        category: Joi.string().required(),
        
        address: Joi.string().optional().allow(""),
        isVirtual: Joi.bool().required(),
        isInPerson: Joi.bool().required(),
        
        price: Joi.number().required(),
        isPriceNegotiable: Joi.boolean(),

        isShowMobileNo: Joi.boolean().required(),
        isShowLocation: Joi.boolean().required(),

        comment: Joi.string().allow(""),

        dateTime: Joi.string().required(),
        endDateTime: Joi.string().required(),
        isDateTimeFlexible: Joi.boolean().required(),
        recurringType: Joi.string().required(),

        duration: Joi.string().optional()
    }
})

export const validateCancelGig = celebrate({
    body: {
        Id: Joi.string(),
        reason: Joi.string().allow('')
    }
})

export const markCompleteGig = celebrate({
    body: {
        Id: Joi.string(),
        studentId: Joi.string()
    }
})

export const validateUnlistGig = celebrate({
    body: {
        Id: Joi.string()
    }
})

// export const validateGetGigs = celebrate({

// })

export const validateHireApplicant = celebrate({
    body: {
        gigId: Joi.string().required(),
        applicantId: Joi.string().required()
    }
})
