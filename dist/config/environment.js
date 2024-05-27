"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SERVER = exports.BASE_URL = exports.ENC = exports.SALT = exports.PORT = exports.URI = exports.MONGODB_PORT = exports.MONGODB_HOST = exports.MONGODB_DATABASE = exports.MONGODB_PASSWORD = exports.MONGODB_USER = exports.ENVIRONMENT = void 0;
const dotenv = require("dotenv");
const fs = require("fs");
const path = require("path");
exports.ENVIRONMENT = process.env.NODE_ENV;
switch (exports.ENVIRONMENT) {
    case "development": {
        if (fs.existsSync(path.join(__dirname, "../../.env.development"))) {
            dotenv.config({ path: ".env.development" });
        }
        else {
            console.log('No env file found for the current enviroment');
            process.exit(1);
        }
        break;
    }
    case "testing": {
        if (fs.existsSync(path.join(__dirname, "../../.env.testing"))) {
            dotenv.config({ path: ".env.testing" });
        }
        else {
            console.log('No env file found for the current enviroment');
            process.exit(1);
        }
        break;
    }
    case "staging": {
        if (fs.existsSync(path.join(__dirname, "../../.env.staging"))) {
            dotenv.config({ path: ".env.staging" });
        }
        else {
            process.exit(1);
        }
        break;
    }
    case "production": {
        if (fs.existsSync(path.join(__dirname, "../../.env.production"))) {
            dotenv.config({ path: ".env.production" });
        }
        else {
            console.log('No env file found for the current enviroment');
            process.exit(1);
        }
        break;
    }
    default: {
        if (fs.existsSync(path.join(__dirname, "../../.env.local"))) {
            dotenv.config({ path: ".env.local" });
        }
        else {
            console.log('No env file found for the current enviroment');
            process.exit(1);
        }
    }
}
exports.MONGODB_USER = process.env["MONGODB_USER"];
exports.MONGODB_PASSWORD = process.env["MONGODB_PASSWORD"];
exports.MONGODB_DATABASE = process.env["MONGODB_DATABASE"];
exports.MONGODB_HOST = process.env["MONGODB_HOST"];
exports.MONGODB_PORT = process.env["MONGODB_PORT"];
function URI() {
    if (exports.MONGODB_DATABASE && exports.MONGODB_PASSWORD) {
        return `mongodb://${exports.MONGODB_USER}:${exports.MONGODB_PASSWORD}@${exports.MONGODB_HOST}:${exports.MONGODB_PORT}/${exports.MONGODB_DATABASE}`;
    }
    return `mongodb://${exports.MONGODB_HOST}:${exports.MONGODB_PORT}/${exports.MONGODB_DATABASE}`;
}
exports.URI = URI;
exports.PORT = process.env["PORT"];
exports.SALT = process.env["SALT"];
exports.ENC = process.env["ENC"];
exports.BASE_URL = process.env["baseURL"];
exports.SERVER = {
    APP_NAME: process.env["APP_NAME"],
    OTP_VERIFICATION: process.env["OTP_VERIFICATION"],
    APPLE_DATA: {
        APPLE_URL: "https://api.sandbox.push.apple.com",
        KEY_FILE: process.env["APPLE_FILE"],
        KEY_ID: process.env["APPLE_KEY_ID"],
        ACCOUNT: process.env["APPLE_ACCOUNT"],
    },
    APP_URL: process.env["APP_URL"],
    TEMPLATE_PATH: process.cwd() + "/src/views/",
    UPLOAD_DIR: process.cwd(),
    PUBLIC_DIR: process.cwd() + "/src/public/priceExcel",
    SMS_URL: process.env["SMS_URL"],
    verifyEmailUrl: process.env["APP_URL"] + "unigig/api/" + process.env["API_VERSION"] + "/user/verify-email/",
    SUPPORT_MAIL: "support@unigiig.com",
    RABBIT_MQ: process.env["RABBIT_MQ"],
    API_BASE_URL: "/unigig/api/" + process.env["API_VERSION"],
    MAIL: {
        SMTP: {
            HOST: process.env["SMTP_HOST"],
            PORT: process.env["SMTP_PORT"],
            USER: process.env["SMTP_USER"],
            PASSWORD: process.env["SMTP_PASSWORD"]
        },
        SES: {
            SNS_ACCESS_KEY_ID: process.env["SES_ACCESS_KEY_ID"],
            SNS_SECRET_ACCESS_KEY: process.env["SES_SECRET_ACCESS_KEY"],
            SNS_API_VERSION: process.env["SES_API_VERSION"],
            SNS_REGION: process.env["SES_REGION"]
        }
    },
    BASIC_AUTH: {
        NAME: "admin",
        PASS: "Admin@123"
    },
    DEFAULT_OTP: "123456",
    ADMIN_CREDENTIALS: {
        EMAIL: "",
        PASSWORD: "",
        NAME: "",
    },
    FCM_SERVER_KEY: process.env["FCM_SERVER_KEY"] || '',
    FCM_DATABASE_URL: process.env["DATABASE_URL"] || '',
    FIRESTORE: {
        PROJECT_ID: process.env["FIRESTORE_PROJECT_ID"],
        KEY_FILE_NAME: process.env["FIRESTORE_FILE_NAME"]
    },
    REDIS_HOST: process.env['REDIS_HOST'] || '',
    REDIS_PORT: process.env['REDIS_PORT'] || '',
    REDIS_DB: process.env['REDIS_DB'] || 9,
    IS_REDIS_ENABLE: false,
    IS_SINGLE_DEVICE_LOGIN: true,
    IN_ACTIVITY_SESSION: false,
    LOGIN_TOKEN_EXPIRATION_TIME: 180 * 24 * 60 * 60 * 1000,
    API_KEY: "123456",
    JWT_CERT_KEY: "xC#2c3$##$dsjdDS343",
    JWT_ALGO: "HS256",
    REDIS: {
        SERVER: "localhost",
        PORT: 6379,
        NAMESPACE: "uniGig",
        APP_NAME: "UniGiig"
    },
    JOB_SCHEDULER_TYPE: {
        AUTO_SESSION_EXPIRE: "AUTO_SESSION_EXPIRE"
    },
    SALT_ROUNDS: 10,
    ENVIRONMENT: process.env["NODE_ENV"],
    ADMIN_URL: process.env["ADMIN_URL"],
    PEPPER: 'y7o0u!@$5fLoWeR6Fe$#44sd%f',
    TWILIO: {
        ACCOUNT_SID: process.env["ACCOUNT_SID"],
        AUTH_TOKEN: process.env["AUTH_TOKEN"],
        TWILIO_NUMBER: process.env["TWILIO_NUMBER"]
    },
    SNS: {
        ACCESS_KEY_ID: process.env["SNS_ACCESS_KEY_ID"],
        SECRET_ACCESS_KEY: process.env["SNS_SECRET_ACCESS_KEY"],
        ANDROID_ARN: process.env["SNS_ANDROID_ARN"],
        IOS_ARN: process.env["SNS_IOS_ARN"],
        API_VERSION: process.env["SNS_API_VERSION"],
        REGION: process.env["SNS_REGION"],
        TOPIC_ARN: process.env["TOPIC_ARN"],
        PROTOCOL: process.env["SNS_PROTOCOL"]
    },
    SMS_TYPE: 1,
    S3: {
        AWS_BUCKET: process.env["AWS_BUCKET"],
        AWS_ACCESS_KEY: process.env["AWS_ACCESS_KEY"],
        AWS_SECRET_KEY: process.env["AWS_SECRET_KEY"],
        AWS_SESSION_KEY: process.env["AWS_SESSION_KEY"],
        AWS_REGION: process.env["AWS_REGION"]
    }
};
//# sourceMappingURL=environment.js.map