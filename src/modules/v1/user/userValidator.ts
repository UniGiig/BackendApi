import { CONSTANT } from '../../../config/constant';
import { celebrate, Joi, errors, Segments } from 'celebrate';
import { fieldsValidator } from "../../../utils";

export const validateSignup = celebrate({
    body: {
        name: fieldsValidator.name["minlength"],
        contactPerson: fieldsValidator.name["minlength"],
        gstIn: Joi.string().trim().min(5),
        panNo: Joi.string().trim().min(5),
        email: fieldsValidator.email["optional"],
        countryCode: fieldsValidator.countryCode["optional"],
        mobileNo: fieldsValidator.mobileNo["optional"],
        password: fieldsValidator.password["required"],
        deviceId: fieldsValidator.deviceId,
        deviceToken: fieldsValidator.deviceToken,


        // distribution: Joi.string().optional(),
        transport: Joi.string().optional(),
        salesStaf: Joi.string().optional(),
        NoOFEmp: Joi.string().optional(),
        customerGroup: Joi.string().optional(),
        dispatchPlant: Joi.string().allow("").optional(),
        transporterName: Joi.string().optional(),
        cartridge: Joi.string().allow("").optional(),

        transportationMode: Joi.string().allow("").optional(),
        discount: Joi.number().allow("").optional(),
        distributionArea: Joi.string().allow("").optional(),

        constitutionApplication: Joi.array().optional(),
        businessAssociations: Joi.array().optional(),

        panImage: Joi.string().optional(),
        gsTImage: Joi.string().optional(),

        address: Joi.object({
                    address: fieldsValidator.address,
                    landmark: fieldsValidator.landmark,
                    houseNo: fieldsValidator.houseNo,
                    state: fieldsValidator.state,
                    district: Joi.string().allow(""),
                    city: fieldsValidator.city,
                    pincode: fieldsValidator.pincode
                }).optional()
    }
});

export const validateEditUserByAdmin = celebrate({
    body: {
        Id: fieldsValidator.userId["required"],
        name: fieldsValidator.name["minlength"],
        contactPerson: fieldsValidator.name["minlength"],
        gstIn: Joi.string().trim().allow("").optional(),
        panNo: Joi.string().trim().allow("").optional(),
        email: fieldsValidator.email["optional"],
        countryCode: fieldsValidator.countryCode["optional"],
        mobileNo: fieldsValidator.mobileNo["optional"],
        priceGroup: Joi.string().optional(),
        productCategory: Joi.string().optional(),

        customerGroup: Joi.string().optional(),
        dispatchPlant: Joi.string().allow("").optional(),
        transportationMode: Joi.string().allow("").optional(),
        cartridge: Joi.string().allow("").optional(),
        discount: Joi.number().allow("").optional(),
        distributionArea: Joi.string().allow("").optional(),
        transporterName: Joi.string().allow("").optional(),

        userCode: Joi.string().allow("").optional(),
        password: Joi.string().optional(),
        status: Joi.string().valid(CONSTANT.STATUS.ACTIVE, CONSTANT.STATUS.BLOCKED, CONSTANT.STATUS.INACTIVE).optional(),
    }
});

export const validateAddAddress = celebrate({
    body: {
        address: fieldsValidator.address,
        landmark: fieldsValidator.landmark,
        houseNo: fieldsValidator.houseNo,
        state: fieldsValidator.state,
        district: Joi.string().allow(""),
        city: fieldsValidator.city,
        pincode: fieldsValidator.pincode
    }
});

export const validateEditAddress = celebrate({
    body: {
        addressId: fieldsValidator.addressId,
        address: fieldsValidator.address,
        landmark: fieldsValidator.landmark,
        houseNo: fieldsValidator.houseNo,
        state: fieldsValidator.state,
        district: Joi.string().allow(""),
        city: fieldsValidator.city,
        pincode: fieldsValidator.pincode
    }
});

export const validateDeleteAddress = celebrate({
    query: {
        addressId: fieldsValidator.addressId
    }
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

export const validateUserDetail = celebrate({
    query: {
        userId: Joi.string()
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

export const StudentSignup = celebrate({
    body: {
        // Same code - need to customize regex
        email: Joi.string()
		.trim()
		.lowercase()
		.email()
		.regex(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.edu$/)
		.required(),
        password: fieldsValidator.password['required'],
        platform: Joi.string().valid("ios", "android").required()
    }
})

export const VerifyEmailOtp = celebrate({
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

export const ClientSignup = celebrate({
    body: {
        countryCode: fieldsValidator.countryCode["required"],
        mobileNo: fieldsValidator.mobileNo["required"],
        platform: Joi.string().valid("ios", "android")
    }
})

export const VerifyOtp = celebrate({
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
