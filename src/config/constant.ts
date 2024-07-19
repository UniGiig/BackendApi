export const VALIDATION_CRITERIA = {
    FIRST_NAME_MIN_LENGTH: 3,
    FIRST_NAME_MAX_LENGTH: 10,
    MIDDLE_NAME_MIN_LENGTH: 3,
    MIDDLE_NAME_MAX_LENGTH: 10,
    LAST_NAME_MIN_LENGTH: 3,
    LAST_NAME_MAX_LENGTH: 10,
    NAME_MIN_LENGTH: 3,
    COUNTRY_CODE_MIN_LENGTH: 1,
    COUNTRY_CODE_MAX_LENGTH: 4,
    PASSWORD_MIN_LENGTH: 3,
    PASSWORD_MAX_LENGTH: 30
}

export const CONSTANT = {
    APP_NAME: "UniGig App",
    APP_HASH: undefined,
    LIMIT: 10,
    MAX_LIMIT: 100,
    MAX_CHILDS: 4,
    MAX_ADD_MY_BOOK: 8,
    MAX_DB_INSERT_LIMIT: 100000,
    defaultRadius: 30, //in miles
    itemLimit: 10,
    DEFAULT_PASSWORD: "Admin@123",
    MAX_UNIX_TIME_DAY: 86400000,
    FOURTY_FIVE_MIN_MILLISECOND: 2700000,
    SIXTY_MIN_MILLISECOND: 3600000,
    CONFIGURATION: {
        CLIENT: 1
    },
    BRAND: {
        BRANDED: "branded",
        UNBRANDED: "unbranded"
    },
    CURRENCY: {
        US: "$"
    },
    GIG_LIST_TYPE: {
        SCHEDULED: "scheduled",
        PAST: "past",
        REQUESTS: "requests",
        APPLIED: "applied"
    },
    GIG_STATUS: {
        SCHEDULED : "scheduled",
        PENDING: "pending",
        PAST: "past",
        CANCELLED: "canceled",
        ACTIVE: "active",
        INACTIVE: "inactive",
        DELETED: "deleted",
        APPLIED: "applied",
        INTERESTED: "interested",
        HIRED:"hired",
        UNLIST: "unlist",
        CLOSED: "closed",
        COMPLETED: "completed",
        EXPIRED: "expired"
    },
    // Chat Status Valid Values
    GIG_CHAT_STATUS: {
        NO_COMMUNICATION:"noCommunication",
        CLIENT_MESSAGED:"clientMessagedStudentDidNotReply",
        STUDENT_MESSAGED:"studentMessagedClientDidNotReply",
        ONGOING_COMMUNICATION:"ongoingCommunication"
    },
    RECURRING_TYPE: {
        ONETIME: 'onetime',
        DAILY: 'daily',
        MONTHLY: 'monthly',
        WEEKLY: 'weekly'
    },
    STATUS: {
        BLOCKED: "blocked",
        DELETED: "deleted",
        ACTIVE: "active",
        CANCEL: "cancel",
        INACTIVE: "inactive",
        UN_BLOCKED: "unblocked",
        IN_STOCK: "in-stock",
        OUT_STOCK: "out-stock",
        COMPLETED: "completed",
        PENDING: "pending"
    },
    PAYMENT_STATUS: {
        PENDING: "pending", // By default paument is pending
        PAYMENT_PENDING: "paymentPending", // When payment is pending from bank
        SUCCESS: "success", // When get response from payment gateway success or order is delivered
        FAILED: "failed" // When get payment status as failed from payment gateway
    },
    PERMISSION_MODULES: {
        DASHBOARD: "dashboard",
        USERS: "users",
    },
    ADMIN_ACTION_TYPE: {
        CHANGE_STATUS: 1,
        DELETE: 2
    },
    NOTIFICATION_TYPE: {
        BULK_NOTIFICATION: "1",
        ONE_TO_ONE: "2",
        DEVICE_TYPE: "deviceType",
        ALL: "all",
        SELECTED_USERS: "selectedUsers",
        ADMIN_PUSH: "adminPush"
    },
    HTTP_STATUS_CODE: {
        OK: 200,
        AGAIN: 205,
        CREATED: 201,
        UPDATED: 202,
        LOGIN_OTP: 208,
        AADHAR: 409,
        NO_CONTENT: 204,
        BAD_REQUEST: 400,
        UNAUTHORIZED: 401,
        PAYMENY_REQUIRED: 402,
        ACCESS_FORBIDDEN: 403,
        URL_NOT_FOUND: 404,
        METHOD_NOT_ALLOWED: 405,
        PRICE_MISMATCHED: 409,
        UNREGISTERED: 410,
        PAYLOAD_TOO_LARGE: 413,
        ACCOUNT_ALREADY_EXIST: 424,
        CONCURRENT_LIMITED_EXCEEDED: 429,
        CALL_NOT_ONGOING: 431,
        INTERNAL_SERVER_ERROR: 500,
        BAD_GATEWAY: 502,
        SHUTDOWN: 503
    },
    HTTP_RESPONSED: {
        FAILED_API_RESPONSE: (status, msg = null) => {
            return {
                success: false,
                statusCode: status,
                message: msg || "Internal server error",
                result: {},
                time: 0
            }
        },
        INVALID_URL_RESPONSE: {
            success: false,
            statusCode: 404,
            message: "Invalid route",
            result: {},
            time: 0
        }
    },
    DB_MODEL_REF: {
        ADMIN: "admins",
        USERS: "users",
        GIGS: "gigs",
        GIG_HISTORY: "gigHistory",
        LOGIN_HISTORY: "login_history",
        CATEGORIES: "categories",
        SAVED_GIGS: "savedGigs",
        STUDENT_GIGS: "studentGigs",
        REVIEW_GIGS: "reviewGigs",
        NOTIFICATION: "notifications",
        CONTACT: "contact",
        VERSION: "versions"
    },
    NOTIFICATIONS: {
        GIG_CREATED: "gigCreated",
        GIG_APPLIED: "gigApplied",
        STUDENT_HIRED: "studentHired",
        GIG_COMPLETED: "gigCompleted",
        GIG_CENCELLED: "gigCancelled",
        GIG_RESCEHDULED: "gigRescheduled",
        GIG_RATED: "gigRated",
        GIG_REMINDER: "gigReminder"
    },
    GIG_ACTIONS: {
        UPDATE: "update",
        RESCHEDULE: "reschedule"
    },
    DEVICE_TYPE: {
        IOS: "ios",
        ANDROID: "android",
        WEB: 3,
        All: 4
    },
    SOCIAL_LOGIN_TYPE: {
        FACEBOOK: "facebook",
        GOOGLE: "google",
        INSTA: "instagram",
        TWITTER: "twitter",
        LINKED_IN: "linkedin",
        APPLE: "apple",
    },
    REGEX: {
        EMAIL: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$/,
        // EMAIL: /^(([^<>()\[\]\\.,;:\s@']+(\.[^<>()\[\]\\.,;:\s@']+)*)|('.+'))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        /* URL: /^(http?|ftp|https):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|\
            int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/, */
        URL: /^(https?|http|ftp|torrent|image|irc):\/\/(-\.)?([^\s\/?\.#-]+\.?)+(\/[^\s]*)?$/i,
        SSN: /^(?!219-09-9999|078-05-1120)(?!666|000|9\d{2})\d{3}-(?!00)\d{2}-(?!0{4})\d{4}$/, // US SSN
        ZIP_CODE: /^[0-9]{5}(?:-[0-9]{4})?$/,
        PASSWORD: /(?=[^A-Z]*[A-Z])(?=[^a-z]*[a-z])(?=[^0-9]*[0-9]).{8,}/, // Minimum 6 characters, At least 1 lowercase alphabetical character, At least 1 uppercase alphabetical character, At least 1 numeric character, At least one special character
        COUNTRY_CODE: /^\d{1,4}$/,
        MOBILE_NUMBER: /^\d{6,16}$/,
        STRING_REPLACE: /[-+ ()*_$#@!{}|\/^%`~=?,.<>:;'"]/g,
        MONGO_ID: /^[a-f\d]{24}$/i,
        NAME: /^[a-zA-Z0-9 ]*$/
    },
    VALIDATION_MESSAGE: {
        firstName: {
            required: "Please enter first name.",
            minlength: `First name must be between ${VALIDATION_CRITERIA.FIRST_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.FIRST_NAME_MAX_LENGTH} characters.`,
            maxlength: `First name must be between ${VALIDATION_CRITERIA.FIRST_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.FIRST_NAME_MAX_LENGTH} characters.`
        },
        middleName: {
            minlength: `Middle name must be between ${VALIDATION_CRITERIA.MIDDLE_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.MIDDLE_NAME_MAX_LENGTH} characters.`,
            maxlength: `Middle name must be between ${VALIDATION_CRITERIA.MIDDLE_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.MIDDLE_NAME_MAX_LENGTH} characters.`
        },
        lastName: {
            minlength: `Last name must be between ${VALIDATION_CRITERIA.LAST_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.LAST_NAME_MAX_LENGTH} characters.`,
            maxlength: `Last name must be between ${VALIDATION_CRITERIA.LAST_NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.LAST_NAME_MAX_LENGTH} characters.`
        },
        name: {
            required: "Please enter name.",
            minlength: `Name must be between ${VALIDATION_CRITERIA.NAME_MIN_LENGTH}-${VALIDATION_CRITERIA.NAME_MIN_LENGTH} characters.`
        },
        email: {
            required: "Please enter email address.",
            pattern: "Please enter a valid email address."
        },
        countryCode: {
            required: "Please enter country code.",
            pattern: "Please enter a valid country code.",
            minlength: `Country code must be between ${VALIDATION_CRITERIA.COUNTRY_CODE_MIN_LENGTH}-${VALIDATION_CRITERIA.COUNTRY_CODE_MAX_LENGTH} characters.`,
            maxlength: `Country code must be between ${VALIDATION_CRITERIA.COUNTRY_CODE_MIN_LENGTH}-${VALIDATION_CRITERIA.COUNTRY_CODE_MAX_LENGTH} characters.`
        },
        mobileNo: {
            required: "Please enter mobile number.",
            pattern: "Please enter a valid mobile number."
        },
        password: {
            required: "Please enter password.",
            pattern: "Please enter a valid password.",
            minlength: `Password must be between ${VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH}-${VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH} characters.`,
            maxlength: `Password must be between ${VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH}-${VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH} characters.`
        },
        oldPassword: {
            required: "Please enter old password.",
            minlength: `Old password must be between ${VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH}-${VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH} characters.`,
            maxlength: `Old password must be between ${VALIDATION_CRITERIA.PASSWORD_MIN_LENGTH}-${VALIDATION_CRITERIA.PASSWORD_MAX_LENGTH} characters.`
        },
        socialLoginType: {
            required: "Social login type is required."
        },
        status: {
            required: "Status is required."
        },
        file: {
            required: "File is required."
        },
        image: {
            required: "Image is required."
        },
        title: {
            required: "Please enter title."
        },
        link: {
            required: "Please enter link.",
            pattern: "Please enter a valid link."
        },
        message: {
            required: "Please enter message."
        },
        gender: {
            required: "Gender is required."
        },
        description: {
            required: "Please enter description."
        },
        type: {
            required: "Type is required."
        },
        refreshToken: {
            required: "Refresh token is required."
        },
        updateType: {
            required: "Version update type is required."
        },
        platform: {
            required: "Platform is required."
        },
        accessToken: {
            required: "Access token is required."
        },
        contentId: {
            required: "Content id is required.",
            pattern: "Please enter a valid content id."
        },
        faqId: {
            required: "Faq id is required.",
            pattern: "Please enter a valid faq id."
        },
        notificationId: {
            required: "Notification id is required.",
            pattern: "Please enter a valid notification id."
        },
        userId: {
            required: "User id is required.",
            pattern: "Please enter a valid user id."
        },
        Id: {
            required: "Id is required.",
            pattern: "Please enter a valid Id."
        },
        retailId: {
            required: "Retail id is required.",
            pattern: "Please enter a valid retail id."
        },
        hawkerId: {
            required: "Cart Captain id is required.",
            pattern: "Please enter a valid Cart Captain id."
        },
        versionId: {
            required: "Version id is required.",
            pattern: "Please enter a valid version id."
        },
        productId: {
            required: "Product id is required.",
            pattern: "Please enter a valid product id."
        },
        storeCartId: {
            required: "Store cart id is required.",
            pattern: "Please enter a valid store cart id."
        },
        orderId: {
            required: "Order id is required.",
            pattern: "Please enter a valid order id."
        },
        storeId: {
            required: "Store id is required.",
            pattern: "Please enter a valid store id."
        },
        offerId: {
            required: "Offer id is required.",
            pattern: "Please enter a valid offer id."
        }
    },
    USER_TYPES: {
        client: 0,
        student: 1
    },
    GENDER: {
        MALE: 1,
        FEMALE: 2,
        OTHER: 3,
        ANY: 4
    },
    ADDRESS_TYPE: {
        HOME: "home",
        OFFICE: "office",
        OTHER: "other"
    },
    PAGINATION: {
        limit: 20,
        DIRECTION: {
            up: 1,
            down: 2
        }
    },
    PAGE: {
        ABOUT: 1,
        TERMS: 2,
        PRIVACY: 3
    },
    PAGE_CONTENT: {
        ABOUT: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        TERMS: "Lorem Ipsum is simply dummy text of the printing and typesetting industry",
        PRIVACY: "Lorem Ipsum is simply dummy text of the printing and typesetting industry"
    },
    LANGUAGE: {
        ENGLISH: 1,
        JAPANESE: 2
    },
    CONFIG_CMS: {
        FAQ: {
            QUESTION: {
                MIN_LENGTH: 10,
                MAX_LENGTH: 500,
            },
            ANSWER: {
                MIN_LENGTH: 10,
                MAX_LENGTH: 2000,
            }
        },
        PAGE: {
            BODY: {
                MIN_LENGTH: 3,
                MAX_LENGTH: 150000,
            }
        }
    },
    ACCOUNT_LEVEL: {
        ADMIN: "admin",
        USER: "user",
        SUB: "sub_admin",
        Demo: "Demo"
    },
    SOCIAL_LINKS: {
        FACEBOOK: "https://www.facebook.com",
        INSTAGRAM: "https://www.instagram.com",
        TWITTER: "https://twitter.com"
    },
    DEEPLINK : {
        DEFAULT_FALLBACK_URL: "https://play.google.com/store/apps/details?id=com.Demo",
        // for android deeplink
        ANDROID_SCHEME: "Demo://", // scheme:// + app url + ?token=&type=
        // for ios user deeplink
        IOS_SCHEME: "applink.Demo.in://", // ustandbyuser:///appointment@token=&status=
        // for ios sp deeplink
        IOS_STORE_LINK: "https://apps.apple.com/in/app/Demo/id1535604100",
        ANDROID_PACKAGE_NAME: "com.Demo" // when app is not installed redirect to google playstore
    },
    EMAIL_TEMPLATE : {
        ADDRESS: "",
        SUBJECT: {
            FORGOT_PWD_EMAIL: "Reset Password Request",
            RESET_PASSWORD: "Reset password link",
            VERIFY_EMAIL: "Verify e-mail address",
            WELCOME: "Complete Your UniGig Registration - Verify Your Email",
            STUDENT_RESET_PASSWORD: 'Reset Your UniGig Password - Confirm Your Email',
            CARSH_EMAIL: "Demo App Crash Email",
            IMPORT_SHEET_FAILURE: "Import Sheet Failure",
            CONTACT_US: "Contact Us"
        },
        CRASH_REPORT_EMAIL_TO: "",
        BCC_MAIL: [""],
        FROM_MAIL: "noreply@unigiig.com"
    },
    JOB_SCHEDULER_TYPE : {
        AUTO_SESSION_EXPIRE: "AUTO_SESSION_EXPIRE"
    },
    SMS_SENDING_TYPE : {
        TWILIO: 1,
        AWS_SDK: 2,
        NIMBUS_SDK: 3
    },
    SUB_ADMIN_ROLE: {
        NONE: 1,
        VIEW: 2,
        MODIFY: 3
    },
    OTP_ACTION: {
        FORGOT_PASSWORD: "forgotPassword",
        LOGIN: "login",
        VERIFY_MOBILE: "verifyMobileNumber" 

    },
    TOKEN_TYPE: {
        USER_LOGIN: "USER_LOGIN",
        USER_SIGNUP: "USER_SIGNUP",
        VERIFY_OTP: "VERIFY_OTP",
        FORGOT_PASSWORD: "FORGOT_PASSWORD",
        VERIFY_EMAIL: "VERIFY_EMAIL",
        CREATE_ADMIN: "CREATE_ADMIN",
        ADMIN_LOGIN: "ADMIN_LOGIN",
        Demo_PANEL_LOGIN: "Demo_PANEL_LOGIN",
        CHANGE_PASSWORD: 'CHANGE_PASSWORD'
    },
    REMINDER_TYPE: {
        ONTIME : "onTime",
        ONE_HOUR_BEFORE : "oneHourBefore",
        THREE_HOURS_BEFORE : "threeHourBefore",
        SIX_HOURS_BEFORE : "sixHourBefore",
        TWELVE_HOURS_BEFORE : "twelveHourBefore",
        ONE_DAY_BEFORE : "oneDayBefore",
        THREE_DAYS_BEFORE : "threeDaysBefore",
        ONE_WEEK_BEFORE : "oneWeekBefore"
    },
    ADMIN_TYPE: {
        ADMIN: "admin",
        SUBADMIN: "subadmin"
    },
    SETTING_TYPE: {
        MAINTENANCE: "maintenance"
    },
    SMS: {
        TOKEN: "[TOKEN]",
        TEMPLATES: {
            SEND_OTP: "Use this otp to verify your mobile number OTP_NUMBER - UniGiig",
            STUDENT_APPLIED: "UniGiig: STUDENT_NAME has applied to your GIIG_NAME gig.",
            HIRED_STUDENT: "UniGiig: Congratulations! You are hired for GIIG_NAME by CLIENT_NAME",
            GIG_COMPLETED: "UniGiig: Congratulations for completing GIIG_NAME gig successfully!",

            STUDENT_RATED: "UniGiig: CLIENT_NAME as rated you for GIIG_NAME gig.",
            STUDENT_GIG_RESCEDULED: "UniGiig: Your GIIG_NAME gig is resceduled to a different time.",


            STUDENT_GIG_CANCELLED: "UniGiig: Unfortunately, CLIENT_NAME as canceled your sceduled GIIG_NAME gig.",
            CLIENT_GIIG_CANCELLED: "UniGiig: Unfortunately, STUDENT_NAME has canceled your scheduled GIIG_NAME gig."

        }
    }
};


