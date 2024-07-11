import { CONSTANT } from '../../../config/constant';
import { celebrate, Joi, errors, Segments } from 'celebrate';
import { fieldsValidator } from "../../../utils";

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
        email: fieldsValidator.email['optional'],
        countryCode: fieldsValidator.countryCode['optional'],
        mobileNo: fieldsValidator.mobileNo['optional']
    }
});

export const changeForgotPassword = celebrate({
    body: {
        actionId: fieldsValidator.actionId,
        userId: fieldsValidator.userId["required"],
        password: Joi.string().required(),
        deviceId: fieldsValidator.deviceId
    }
});

export const verifyToken = celebrate({
    body: {
        token: Joi.string().required()
    }
});

export const requestResetPassword = celebrate({
    body: {
        email: Joi.string().email()
    }
})

export const verifyResetPasswordOTP = celebrate({
    body: {
        email: Joi.string().email(),
        otp: Joi.string(),
        platform: Joi.string().default("ios").valid("ios", "android").optional(),
    }
})

export const resetPassword = celebrate({
    body: {
        email: Joi.string(),
        password: Joi.string(),
    }
})

export const validateUserDetail = celebrate({
    query: {
        userId: Joi.string()
    }
});

export const validateProfile = celebrate({
    body: {
        firstName: Joi.string().min(3).required(),
        lastName: Joi.string().allow(""),
        aboutYourSelf: Joi.string().allow(""),
        address: Joi.string().allow("")
    }
});

export const validateDeleteUser= celebrate({
    params: {
        userId: Joi.string().required()
    }
});

export const validateBlockUser = celebrate({
    body: {
        status: fieldsValidator.status["required"]
    }
});

export const validateMultiBlock = celebrate({
    body: {
        userIds: Joi.array().items(fieldsValidator.userId["required"]).required(),
	    status: fieldsValidator.status["required"]
    }
});

export const changePassword = celebrate({
    body: {
        oldPassword: Joi.string().required(),
        password: Joi.string().required(),
        deviceId: fieldsValidator.deviceId
    }
});

export const studentSignup = celebrate({
    body: {
        // Same code - need to customize regex
        email: Joi.string()
		.trim()
		.lowercase()
		.email()
		// .regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.edu$/)
		.required(),
        password: fieldsValidator.password['required'],
        platform: Joi.string().default("ios").valid("ios", "android").optional(),
        deviceId: fieldsValidator.deviceId,
        deviceToken: fieldsValidator.deviceToken
    }
})

export const verifyEmailOtp = celebrate({
    body: {
        email: fieldsValidator.email['required'],
        otp: fieldsValidator.otp
    }
})

export const validateFinishStudentSignup = celebrate({
    body: {
		categories: Joi.array().unique()
    }
})

export const clientSignup = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        platform: Joi.string().default("ios").valid("ios", "android").optional(),
        deviceId: fieldsValidator.deviceId,
        deviceToken: fieldsValidator.deviceToken
    }
})

export const verifyOtp = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        otp: fieldsValidator.otp,
    }
});

export const validateFinishClientSignup = celebrate({
    body: {
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),
        address: Joi.string().required(),
        pushNotificationKey: Joi.string()
    }
})

export const validateStudentSetup = celebrate({
    body: {
        firstName: Joi.string().required(),
        lastName: Joi.string().required(),

        countryCode: fieldsValidator.countryCode['required'],
        mobileNo: fieldsValidator.mobileNo["required"],
        linkedInURL: Joi.string().regex(/http(s)?:\/\/([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/
    ).message("LinkedIn URL incorrect").optional(),
        // zipcode: Joi.number().min(10 ** 4).max(10 ** 5 - 1).required()
        // New examples that now work 01867 and 01867-3665
        zipcode: Joi.string().regex(/^[0-9]{5}(-[0-9]{4})?$/)
    }
})

export const validateStudentSetupOtp = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode['required'],
        mobileNo: fieldsValidator.mobileNo["required"],
        
        otp: fieldsValidator.otp
    }
})

export const validateStudentSetupFinish = celebrate({
    body: {
        about: Joi.string().required()
    }
})

export const validateAddProfilePic = celebrate({
    body: {
        profilePicURL: Joi.string().required(),
    }
})
export const validatePushKey = celebrate({
    body: {
        pushKey: Joi.string().required()
    }
})

export const commonVerifyOtp = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        otp: fieldsValidator.otp
    }
})

export const resendOtp = celebrate({
    body: {
        email: fieldsValidator.email["optional"],
        countryCode: fieldsValidator.countryCode["optional"],
        mobileNo: fieldsValidator.mobileNo["optional"],
        actionType: fieldsValidator.actionType,
        actionId: fieldsValidator.actionId
    }
});

export const changeForgetPassword = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        password: fieldsValidator.password["required"],
    }
});

export const validateLogin = celebrate({
    body: {
        email: fieldsValidator.email["optional"],
        countryCode: fieldsValidator.countryCode["optional"],
        mobileNo: fieldsValidator.mobileNo["optional"],
        password: fieldsValidator.password["optional"],
        
        platform: fieldsValidator.platform["optional"],

        deviceId: fieldsValidator.deviceId,
        deviceToken: fieldsValidator.deviceToken
    }
});

export const validateLoginWithOtp = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        otp: fieldsValidator.otp,
        platform: fieldsValidator.platform["required"],
        deviceId: fieldsValidator.deviceId,
        deviceToken: fieldsValidator.deviceToken
    }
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
