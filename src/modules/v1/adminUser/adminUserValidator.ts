import { CONSTANT } from '../../../config/constant';
import { celebrate, Joi, errors, Segments } from 'celebrate';

export const signup = celebrate({
    body: Joi.object({
        email: Joi.string().allow('').email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(CONSTANT.REGEX.EMAIL).lowercase().trim().optional(),
        password: Joi.string().pattern(CONSTANT.REGEX.PASSWORD).required(),
        // name: Joi.string().alphanum().required().min(3),
        name: Joi.string().regex(CONSTANT.REGEX.NAME).min(3).required(),
        gender: Joi.number().optional().valid(CONSTANT.GENDER.MALE, CONSTANT.GENDER.FEMALE, CONSTANT.GENDER.OTHER),
        imageUrl: Joi.string().allow('').trim().optional(),
        // timezone: Joi.number().required(),
        countryCode: Joi.string().allow('').optional().regex(CONSTANT.REGEX.COUNTRY_CODE),
        phoneNumber: Joi.number().min(10000000).max(1000000000000000 - 1).optional(),
        otpHash: Joi.string().allow('').optional(),
        deviceToken: Joi.string().trim().allow('').optional(),
        voipToken: Joi.string().trim().allow('').optional(),
        deviceModel: Joi.string().trim().allow('').optional(),
        uuid: Joi.string().trim().allow('').optional(),
        deviceType: Joi.number().valid(CONSTANT.DEVICE_TYPE.IOS, CONSTANT.DEVICE_TYPE.ANDROID, CONSTANT.DEVICE_TYPE.WEB).optional()
    })
});

export const profile = celebrate({
    body: {
        name: Joi.string().regex(CONSTANT.REGEX.NAME).allow('').optional(),
        imageUrl: Joi.string().allow('').trim().optional(),
        deviceToken: Joi.string().trim().allow('').optional(),
        voipToken: Joi.string().trim().allow('').optional(),
        deviceModel: Joi.string().trim().allow('').optional(),
        uuid: Joi.string().trim().allow('').optional(),
        deviceType: Joi.number().valid(CONSTANT.DEVICE_TYPE.IOS, CONSTANT.DEVICE_TYPE.ANDROID, CONSTANT.DEVICE_TYPE.WEB).optional()
    }
});

export const forgotPassword = celebrate({
    body: {
        email: Joi.string().allow('').email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(CONSTANT.REGEX.EMAIL).lowercase().trim().optional().messages({
            "string.email": `Please check the format of your email`,
            "string.regex.base": `Please check the format of your email`
          })
    }
});

export const changeForgotPassword = celebrate({
    body: {
	    password: Joi.string().required(),
        accessToken: Joi.string().required(),
    }
});

export const verifyToken = celebrate({
    body: {
	    token: Joi.string().required()
    }
});

export const changePassword= celebrate({
    body: {
        oldPassword: Joi.string().required(),
	    password: Joi.string().required()
    }
});

export const login = celebrate({
    body: Joi.object({
        email: Joi.string().email({ minDomainSegments: 2, tlds: { allow: ['com', 'net'] } }).regex(CONSTANT.REGEX.EMAIL).lowercase().trim().required(),
        password: Joi.string().required(),
        deviceToken: Joi.string().trim().allow('').optional(),
        deviceModel: Joi.string().trim().allow('').optional(),
        deviceType: Joi.number().optional()
    })
});

export const validateUserList = celebrate({
    body: {
        pageNo: Joi.number().default(1).optional().description("Page no"),
        limit: Joi.number().default(20).optional().description("limit"),
        searchKey: Joi.string().optional().description("Search by name, email"),
        sortBy: Joi.string().trim().lowercase().valid("name", "dob", "created").optional().description("name, dob, created"),
        sortOrder: Joi.number().optional().description("1 for asc, -1 for desc"),
        status: Joi.string().optional()
    }
});
