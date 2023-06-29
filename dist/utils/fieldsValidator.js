"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fieldsValidator = void 0;
const Joi = require("joi");
const config = require("../config");
// fields
let firstName = Joi.string()
    .trim()
    .min(config.VALIDATION_CRITERIA.FIRST_NAME_MIN_LENGTH)
    .max(config.VALIDATION_CRITERIA.FIRST_NAME_MAX_LENGTH)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.min":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.firstName["minlength"];
                break;
            case "string.max":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.firstName["maxlength"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.firstName["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.firstName["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let middleName = Joi.string()
    .trim()
    .min(config.VALIDATION_CRITERIA.MIDDLE_NAME_MIN_LENGTH)
    .max(config.VALIDATION_CRITERIA.MIDDLE_NAME_MAX_LENGTH)
    .optional().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.min":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.middleName["minlength"];
                break;
            case "string.max":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.middleName["maxlength"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let lastName = Joi.string()
    .trim()
    .min(config.VALIDATION_CRITERIA.LAST_NAME_MIN_LENGTH)
    .max(config.VALIDATION_CRITERIA.LAST_NAME_MAX_LENGTH)
    .optional().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.min":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.lastName["minlength"];
                break;
            case "string.max":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.lastName["maxlength"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let name = {
    "minlength": Joi.string()
        .trim()
        .min(2)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.name["minlength"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.name["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.name["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "!minlength": Joi.string()
        .trim()
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.name["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.name["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let email = {
    "required": Joi.string()
        .trim()
        .lowercase()
        .email()
        .regex(config.CONSTANT.REGEX.EMAIL)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.email":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["pattern"];
                    break;
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .allow("")
        .lowercase()
        .email()
        .regex(config.CONSTANT.REGEX.EMAIL)
        .optional().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.email":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["pattern"];
                    break;
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.email["pattern"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let employeeId = Joi.string()
    .trim()
    .required();
let countryCode = {
    "required": Joi.string()
        .trim()
        .default("91")
        .regex(config.CONSTANT.REGEX.COUNTRY_CODE)
        .min(config.VALIDATION_CRITERIA.COUNTRY_CODE_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.COUNTRY_CODE_MAX_LENGTH)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["pattern"];
                    break;
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["maxlength"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .allow("")
        .regex(config.CONSTANT.REGEX.COUNTRY_CODE)
        .default("91")
        .min(config.VALIDATION_CRITERIA.COUNTRY_CODE_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.COUNTRY_CODE_MAX_LENGTH)
        .optional().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["pattern"];
                    break;
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.countryCode["maxlength"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let mobileNo = {
    "required": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MOBILE_NUMBER)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.mobileNo["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.mobileNo["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.mobileNo["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MOBILE_NUMBER)
        .optional().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.mobileNo["pattern"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let password = {
    "required": Joi.string()
        .trim()
        .min(config.VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH)
        .default(config.CONSTANT.DEFAULT_PASSWORD)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["pattern"];
                    break;
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["maxlength"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .min(config.VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH)
        .default(config.CONSTANT.DEFAULT_PASSWORD)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["pattern"];
                    break;
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["maxlength"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "required-!pattern": Joi.string()
        .trim()
        .min(config.VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH)
        .default(config.CONSTANT.DEFAULT_PASSWORD)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["maxlength"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional-!default": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.PASSWORD)
        .min(config.VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH)
        .max(config.VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH)
        .optional().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["pattern"];
                    break;
                case "string.min":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["minlength"];
                    break;
                case "string.max":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.password["maxlength"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
};
let oldPassword = Joi.string()
    .trim()
    .min(config.VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH)
    .max(config.VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH)
    .default(config.CONSTANT.DEFAULT_PASSWORD)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.min":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.oldPassword["minlength"];
                break;
            case "string.max":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.oldPassword["maxlength"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.oldPassword["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.oldPassword["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let permission = Joi.array().optional();
let socialLoginType = Joi.string()
    .trim()
    .lowercase()
    .required()
    .valid(config.CONSTANT.SOCIAL_LOGIN_TYPE.FACEBOOK, config.CONSTANT.SOCIAL_LOGIN_TYPE.GOOGLE, config.CONSTANT.SOCIAL_LOGIN_TYPE.APPLE).error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.socialLoginType["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.socialLoginType["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let socialId = Joi.string().trim().required();
let socialToken = Joi.string().trim().optional();
let dob = Joi.number().optional();
let gender = {
    "required": Joi.string()
        .trim()
        .lowercase()
        .required()
        .valid(config.CONSTANT.GENDER.MALE, config.CONSTANT.GENDER.FEMALE, config.CONSTANT.GENDER.OTHER)
        .description("male, female, all").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.gender["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.gender["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .lowercase()
        .optional()
        .valid(config.CONSTANT.GENDER.MALE, config.CONSTANT.GENDER.FEMALE)
};
let profilePicture = Joi.string().allow("").trim().default("").optional();
let file = {
    "required": Joi.any()
        .meta({ swaggerType: "file" })
        .required()
        .description("file exprension .csv|.xlsx|.xls").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.file["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.file["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.any()
        .meta({ swaggerType: "file" })
        .optional()
        .description("file exprension .csv|.xlsx|.xls")
};
let image = {
    "required": Joi.any()
        .meta({ swaggerType: "file" })
        .required()
        .description("Image file").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.image["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.image["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.any()
        .meta({ swaggerType: "file" })
        .optional()
        .description("Image file")
};
let title = {
    "required": Joi.string()
        .trim()
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.title["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.title["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
};
let link = {
    "required": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.URL)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.link["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.link["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.link["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.URL)
        .optional().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.link["pattern"];
                    break;
            }
        });
        return errors;
    })
};
let message = {
    "required": Joi.string()
        .trim()
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.message["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.message["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
};
let appPlatform = {
    "required": Joi.string()
        .trim()
        .required()
        .valid(config.CONSTANT.DEVICE_TYPE.ANDROID, config.CONSTANT.DEVICE_TYPE.IOS, config.CONSTANT.DEVICE_TYPE.WEB, config.CONSTANT.DEVICE_TYPE.All)
        .description("device OS '1'-Android, '2'-iOS, '4'-all").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.platform["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.platform["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
        .valid(config.CONSTANT.DEVICE_TYPE.ANDROID, config.CONSTANT.DEVICE_TYPE.IOS, config.CONSTANT.DEVICE_TYPE.WEB, config.CONSTANT.DEVICE_TYPE.All)
        .description("device OS '1'-Android, '2'-iOS, '4'-all")
};
let description = {
    "required": Joi.string()
        .trim()
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.description["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.description["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
};
// let type = {
// 	"required": Joi.string()
// 		.trim()
// 		.valid([
// 			config.CONSTANT.CONTENT_TYPE.CONTACT_US,
// 			config.CONSTANT.CONTENT_TYPE.PRIVACY_POLICY,
// 			config.CONSTANT.CONTENT_TYPE.TERMS_AND_CONDITIONS,
// 			config.CONSTANT.CONTENT_TYPE.ABOUT_US,
// 			config.CONSTANT.CONTENT_TYPE.ABOUT_HAWKER_APP,
// 		])
// 		.required()
// 		.description("'1'-Privacy Policy, '2'-Terms & Conditions, '3'-FAQ, '4'-Contact Us").error((errors: any) => {
// 			errors.forEach(err => {
// 				switch (err.type) {
// 					case "any.empty":
// 						err.message = config.CONSTANT.VALIDATION_MESSAGE.type["required"];
// 						break;
// 					case "any.required":
// 						err.message = config.CONSTANT.VALIDATION_MESSAGE.type["required"];
// 						break;
// 					default:
// 						break;
// 				}
// 			});
// 			return errors;
// 		}),
// 	"optional": Joi.string()
// 		.trim()
// 		.valid([
// 			config.CONSTANT.CONTENT_TYPE.CONTACT_US,
// 			config.CONSTANT.CONTENT_TYPE.PRIVACY_POLICY,
// 			config.CONSTANT.CONTENT_TYPE.TERMS_AND_CONDITIONS,
// 			config.CONSTANT.CONTENT_TYPE.ABOUT_US
// 		])
// 		.optional()
// 		.description("'1'-Privacy Policy, '2'-Terms & Conditions, '3'-FAQ, '4'-Contact Us")
// };
let question = Joi.string().trim().required();
let answer = Joi.string().trim().required();
let accessToken = Joi.string()
    .required()
    .description("access token of (admin/user)").error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.accessToken["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.accessToken["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let refreshToken = {
    "required": Joi.string()
        .trim()
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.refreshToken["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.refreshToken["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
};
// device
let deviceId = Joi.string().trim().default("").optional();
let deviceToken = Joi.string().trim().default("").optional();
let platform = {
    "required": Joi.string()
        .trim()
        .required()
        .valid(config.CONSTANT.DEVICE_TYPE.ANDROID, config.CONSTANT.DEVICE_TYPE.IOS, config.CONSTANT.DEVICE_TYPE.WEB)
        .description("device OS '1'-Android, '2'-iOS, '3'-WEB").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.platform["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.platform["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .optional()
        .valid(config.CONSTANT.DEVICE_TYPE.ANDROID, config.CONSTANT.DEVICE_TYPE.IOS, config.CONSTANT.DEVICE_TYPE.WEB)
        .description("device OS '1'-Android, '2'-iOS, '3'-WEB")
};
// listing
let pageNo = Joi.number().default(1).optional().description("Page no");
let limit = Joi.number().default(20).optional().description("limit");
let sortOrder = Joi.number().optional().description("1 for asc, -1 for desc");
let status = {
    "required": Joi.string()
        .trim()
        .lowercase()
        .required()
        .valid(config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.PENDING, config.CONSTANT.STATUS.DELETED)
        .description("Status => 'active', 'inactive'").error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.status["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.status["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .lowercase()
        .optional()
        .valid(config.CONSTANT.STATUS.ACTIVE, config.CONSTANT.STATUS.INACTIVE, config.CONSTANT.STATUS.PENDING, config.CONSTANT.STATUS.DELETED)
        .description("Status => 'active', 'inactive'")
};
let fromDate = Joi.number().optional().description("in timestamp");
let toDate = Joi.number().optional().description("in timestamp");
// ids
let contentId = Joi.string()
    .trim()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.contentId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.contentId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.contentId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
// ids
let faqId = Joi.string()
    .trim()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.faqId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.faqId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.faqId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let notificationId = Joi.string()
    .trim()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.notificationId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.notificationId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
let userId = {
    "required": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.userId["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.userId["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.userId["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID).error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.userId["pattern"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let Id = {
    "required": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.Id["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.Id["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.Id["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID).error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.Id["pattern"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
let retailId = {
    "required": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID)
        .required().error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.retailId["pattern"];
                    break;
                case "any.empty":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.retailId["required"];
                    break;
                case "any.required":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.retailId["required"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    }),
    "optional": Joi.string()
        .trim()
        .regex(config.CONSTANT.REGEX.MONGO_ID).error((errors) => {
        errors.forEach(err => {
            switch (err.type) {
                case "string.regex.base":
                    err.message = config.CONSTANT.VALIDATION_MESSAGE.retailId["pattern"];
                    break;
                default:
                    break;
            }
        });
        return errors;
    })
};
const agreeMerge = {
    "optional": Joi.number()
        .integer()
        .optional()
        .default(0)
};
const currentVersion = Joi.boolean()
    .required();
const otp = Joi.number().integer().positive().max((10 ** 6) - 1).min(0)
    .required();
const actionType = Joi.string()
    .required();
const actionId = Joi.string().min(8)
    .required();
const latitude = Joi.number().default(0).unsafe()
    .optional();
const longitude = Joi.number().default(0).unsafe()
    .optional();
const address = Joi.string().required();
const coordinates = Joi.array().optional().items(Joi.number().default(0), Joi.number().default(0));
const city = Joi.string()
    .required();
const hawkerId = {
    "required": Joi.string()
        .trim()
        .required(),
    "optional": Joi.string().trim().optional()
};
const state = Joi.string()
    .required();
const pincode = Joi.number()
    .required();
const addressTpye = Joi.string()
    .valid(config.CONSTANT.ADDRESS_TYPE.HOME, config.CONSTANT.ADDRESS_TYPE.OFFICE, config.CONSTANT.ADDRESS_TYPE.OTHER)
    .required();
const defaultAddress = Joi.boolean().default(false)
    .optional();
const landmark = Joi.string()
    .allow("")
    .default("")
    .optional();
const productId = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.productId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.productId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.productId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const storeCartId = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .optional().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeCartId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeCartId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeCartId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const orderId = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.orderId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.orderId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.orderId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const storeId = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .optional().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const storeIdOptional = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .optional().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.storeId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const offerIdMongo = Joi.string()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.offerId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.offerId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.offerId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
const offerId = Joi.string().allow("").default("").optional();
const quantity = Joi.number().required();
const appType = Joi.number()
    .default("1")
    .description("1=> User App , 2 => Hawker App")
    .optional();
const addressId = Joi.string().required();
const houseNo = Joi.string().required();
const dateTime = Joi.date().required();
let versionId = Joi.string()
    .trim()
    .regex(config.CONSTANT.REGEX.MONGO_ID)
    .required().error((errors) => {
    errors.forEach(err => {
        switch (err.type) {
            case "string.regex.base":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["pattern"];
                break;
            case "any.empty":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["required"];
                break;
            case "any.required":
                err.message = config.CONSTANT.VALIDATION_MESSAGE.versionId["required"];
                break;
            default:
                break;
        }
    });
    return errors;
});
exports.fieldsValidator = {
    firstName,
    middleName,
    lastName,
    agreeMerge,
    name,
    email,
    countryCode,
    mobileNo,
    password,
    oldPassword,
    permission,
    socialLoginType,
    socialId,
    socialToken,
    appType,
    latitude,
    longitude,
    employeeId,
    dob,
    gender,
    profilePicture,
    file,
    image,
    title,
    link,
    message,
    appPlatform,
    description,
    question,
    answer,
    accessToken,
    refreshToken,
    deviceId,
    deviceToken,
    platform,
    pageNo,
    limit,
    sortOrder,
    status,
    fromDate,
    toDate,
    contentId,
    faqId,
    notificationId,
    userId,
    Id,
    versionId,
    currentVersion,
    otp,
    address,
    city,
    state,
    pincode,
    addressTpye,
    defaultAddress,
    landmark,
    coordinates,
    addressId,
    houseNo,
    offerId,
    dateTime,
    hawkerId,
    productId,
    orderId,
    quantity,
    storeId,
    storeIdOptional,
    offerIdMongo,
    retailId,
    actionType,
    actionId
};
//# sourceMappingURL=fieldsValidator.js.map